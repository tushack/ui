const fs = require('fs');
const path = require('path');

const possibleFiles = [
  'app/globals.css',
  'src/app/globals.css',
  'styles/globals.css',
];

const cssFile = possibleFiles.find((file) =>
  fs.existsSync(path.resolve(process.cwd(), file)),
);

if (!cssFile) {
  console.error(
    '❌ globals.css nahi mili. Script project root folder se run karein.',
  );
  process.exit(1);
}

const cssPath = path.resolve(process.cwd(), cssFile);
let css = fs.readFileSync(cssPath, 'utf8');

const startMarker = '/* JL_LOGIN_BLOCK_DOWN_START */';
const endMarker = '/* JL_LOGIN_BLOCK_DOWN_END */';

/*
  Script dobara run karne par purana patch remove hoga,
  duplicate CSS add nahi hogi.
*/
const oldPatchStart = css.indexOf(startMarker);

if (oldPatchStart !== -1) {
  const oldPatchEnd = css.indexOf(endMarker, oldPatchStart);

  if (oldPatchEnd !== -1) {
    css =
      css.slice(0, oldPatchStart) +
      css.slice(oldPatchEnd + endMarker.length);
  }
}

const patch = `
${startMarker}

/* Only move the right-side login content down */
@media (min-width: 901px) {
  .form-panel .login-card > .login-heading {
    margin-top: clamp(55px, 7vh, 76px) !important;
  }
}

/* Keep everything fitted on short desktop screens */
@media (min-width: 901px) and (max-height: 760px) {
  .form-panel .login-card > .login-heading {
    margin-top: 36px !important;
  }
}

${endMarker}
`;

fs.writeFileSync(
  cssPath,
  `${css.trimEnd()}\n\n${patch.trim()}\n`,
  'utf8',
);

console.log(`✅ Login block moved down successfully: ${cssFile}`);
console.log('✅ Left-side section was not changed.');
console.log('✅ Mobile layout was not changed.');