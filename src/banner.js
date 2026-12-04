const C = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  cyan: '\x1b[36m',
  magenta: '\x1b[35m',
  pink: '\x1b[95m',
  yellow: '\x1b[33m',
  green: '\x1b[32m',
  blue: '\x1b[94m',
  gray: '\x1b[90m',
};

export function printBanner({ botName = 'habibi-zapo', owner = '6285181576338' } = {}) {
  const art = [
    `${C.pink}      .---.       ${C.cyan}  _           _     _ _     _                                ${C.reset}`,
    `${C.pink}     /     \\      ${C.cyan} | |         | |   (_) |   (_)                               ${C.reset}`,
    `${C.pink}    | () () |     ${C.cyan} | |__   __ _| |__  _| |__  _ ______ ______ _ _ __   ___     ${C.reset}`,
    `${C.pink}     \\  ^  /      ${C.cyan} | '_ \\ / _\` | '_ \\| | '_ \\| |______|_  / _\` | '_ \\ / _ \\    ${C.reset}`,
    `${C.blue}    /` + `${C.pink}|||||` + `${C.blue}\\     ${C.cyan} | | | | (_| | |_) | | |_) | |       / / (_| | |_) | (_) |   ${C.reset}`,
    `${C.blue}   / ` + `${C.pink}|||||` + `${C.blue} \\    ${C.cyan} |_| |_|\\__,_|_.__/|_|_.__/|_|      /___\\__,_| .__/ \\___/    ${C.reset}`,
    `${C.blue}  '  ` + `${C.pink}| | |` + `${C.blue}  '   ${C.cyan}                                             | |             ${C.reset}`,
    `${C.pink}     (_) (_)      ${C.cyan}                                             |_|             ${C.reset}`,
  ];

  console.log('');
  console.log(art.join('\n'));
  console.log(`${C.gray}  =========================================================================${C.reset}`);
  console.log(`  ${C.bold}${C.magenta}Bot Name  :${C.reset} ${C.green}${botName}${C.reset}`);
  console.log(`  ${C.bold}${C.magenta}Owner Dev :${C.reset} ${C.yellow}${owner}${C.reset}`);
  console.log(`  ${C.bold}${C.magenta}Engine    :${C.reset} ${C.cyan}zapo-js (Node.js 24/7)${C.reset}`);
  console.log(`${C.gray}  =========================================================================${C.reset}`);
  console.log('');
}
