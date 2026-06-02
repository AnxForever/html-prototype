#!/usr/bin/env node
// validate-prototype.mjs · 单文件HTML原型校验脚本
// 用法: node validate-prototype.mjs <path/to/index.html>
//
// 5 条硬规则:
//   1. 包含 <!DOCTYPE html> 和 <meta charset>
//   2. 包含 <meta name="viewport">
//   3. 单文件(除允许的 CDN 列表外,不引用外部 .html/.css/.js)
//   4. 没有 TODO/FIXME 占位(可有 [待用户补充])
//   5. 没有死链图片(<img src=""> 或指向不存在的本地路径)
//
// 退出码: 0 = 通过, 1 = 失败

import { readFileSync, existsSync, statSync } from 'node:fs';
import { resolve } from 'node:path';

const ALLOWED_CDNS = [
  'cdn.jsdelivr.net',
  'unpkg.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com',
  'cdnjs.cloudflare.com',
];

const args = process.argv.slice(2);
if (args.length < 1) {
  console.error('用法: node validate-prototype.mjs <path/to/index.html>');
  process.exit(1);
}

const filePath = resolve(args[0]);
if (!existsSync(filePath)) {
  console.error(`✗ 文件不存在: ${filePath}`);
  process.exit(1);
}

const stat = statSync(filePath);
if (!stat.isFile()) {
  console.error(`✗ 不是文件: ${filePath}`);
  process.exit(1);
}

const content = readFileSync(filePath, 'utf-8');
const errors = [];
const warnings = [];

// ============================================================
// 规则 1: <!DOCTYPE html> + <meta charset>
// ============================================================
if (!/^<!DOCTYPE html>/i.test(content.trim())) {
  errors.push('R1: 缺少 <!DOCTYPE html> 声明');
}
if (!/<meta\s+charset=/i.test(content)) {
  errors.push('R1: 缺少 <meta charset>');
}

// ============================================================
// 规则 2: <meta name="viewport">
// ============================================================
if (!/<meta\s+name=["']viewport["']/i.test(content)) {
  errors.push('R2: 缺少 <meta name="viewport">(移动端会崩)');
}

// ============================================================
// 规则 3: 单文件 - 不引用外部 .html/.css/.js
// ============================================================
const externalLinkRe = /<(?:link|script)\s+[^>]*?(?:src|href)=["']([^"']+)["']/gi;
let match;
while ((match = externalLinkRe.exec(content)) !== null) {
  const url = match[1];
  // 跳过 data: URL 和 fragment
  if (url.startsWith('data:') || url.startsWith('#')) continue;
  // 跳过 mailto/tel
  if (url.startsWith('mailto:') || url.startsWith('tel:')) continue;
  // 跳过允许的 CDN
  if (ALLOWED_CDNS.some(cdn => url.includes(cdn))) continue;
  // 跳过锚点链接
  if (url.startsWith('#')) continue;
  // 跳过当前目录的辅助文件(data-helpers.js、chart-helper.js)
  // 注: 严格单文件模式下也应内联,v0.1 容许外引
  if (/^(data-helpers|chart-helper)\.js$/.test(url)) continue;
  // 跳过 template-*.html 引用
  if (url.includes('template-')) continue;
  // 其他外部资源 → 错误
  if (/\.html?$/i.test(url) || /\.css$/i.test(url) || /\.js$/i.test(url)) {
    errors.push(`R3: 引用了外部文件 ${url}（v0.1 要求单文件或仅允许的辅助 js）`);
  } else {
    warnings.push(`W3: 引用了外部资源 ${url}`);
  }
}

// ============================================================
// 规则 4: 没有 TODO/FIXME 占位
// ============================================================
const todoRe = /\b(?:TODO|FIXME|XXX)\b/gi;
const todoMatches = content.match(todoRe);
if (todoMatches) {
  errors.push(`R4: 包含 ${todoMatches.length} 处 TODO/FIXME 占位(用 [待用户补充] 替代)`);
}

// ============================================================
// 规则 5: 没有死链图片
// ============================================================
const imgRe = /<img\s+[^>]*?src=["']([^"']+)["']/gi;
while ((match = imgRe.exec(content)) !== null) {
  const src = match[1];
  // 跳过 data: URL
  if (src.startsWith('data:')) continue;
  // 跳过外网图片
  if (/^https?:\/\//.test(src)) continue;
  // 跳过空 src
  if (!src || src.trim() === '') {
    errors.push('R5: <img src=""> 空 src');
    continue;
  }
  // 检查本地图片是否存在
  const localPath = resolve(process.cwd(), src);
  if (!existsSync(localPath)) {
    errors.push(`R5: <img src="${src}"> 文件不存在`);
  }
}

// ============================================================
// 输出结果
// ============================================================
console.log(`\n校验文件: ${filePath}`);
console.log(`文件大小: ${(stat.size / 1024).toFixed(2)} KB\n`);

if (errors.length === 0) {
  console.log('✓ OK · 通过所有 5 条硬规则');
  if (warnings.length > 0) {
    console.log('\n⚠ 警告:');
    warnings.forEach(w => console.log(`  - ${w}`));
  }
  process.exit(0);
} else {
  console.log(`✗ FAIL · ${errors.length} 条错误:\n`);
  errors.forEach(e => console.log(`  - ${e}`));
  if (warnings.length > 0) {
    console.log('\n⚠ 警告:');
    warnings.forEach(w => console.log(`  - ${w}`));
  }
  process.exit(1);
}
