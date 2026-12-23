// A PoB build code is base64url(zlib(XML)).
// node tools/engine/code.mjs decode code.txt > build.xml     node tools/engine/code.mjs encode build.xml > code.txt
import {deflateSync, inflateSync} from 'node:zlib';
import {readFileSync} from 'node:fs';
const [, , mode, file] = process.argv;
const text = readFileSync(file, 'utf8');
if (mode === 'decode') process.stdout.write(inflateSync(Buffer.from(text.trim(), 'base64url')));
else if (mode === 'encode') process.stdout.write(deflateSync(Buffer.from(text), {level: 9}).toString('base64').replace(/\+/g, '-').replace(/\//g, '_'));
else { console.error('Use decode or encode'); process.exit(1); }
