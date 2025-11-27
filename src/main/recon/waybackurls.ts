import util from 'util';
import { exec } from 'child_process';
import path from 'path';
import fs from 'fs';
import { toolPath } from '../util';
import { PROJECT_DIR } from '../api/project';
import { connectJson } from '../db/connect';
import { countLines } from '../results/countResults';

const execAsync = util.promisify(exec);

export async function wwayback(outputDir: string = PROJECT_DIR): Promise<{
  message: string;
  success: boolean;
  error: any;
}> {
  const wwaybackPath = toolPath('waybackurls');
  const command = `cat "${path.join(
    outputDir,
    'httpx_live_domains.txt',
  )}" | ${wwaybackPath} > ${path.join(outputDir, 'waybackurls_archive.txt')}`;

  try {
    // Check if archive file exists
    const archiveFile = path.join(outputDir, 'waybackurls_archive.txt');
    if (!fs.existsSync(archiveFile)) {
      // Create empty file if it doesn't exist
      fs.writeFileSync(archiveFile, '');
    }
    const numberOfUrls = await countLines(archiveFile);
    const db = connectJson(path.join(`${outputDir}/details.json`));
    await db.update({
      archive: {
        result: numberOfUrls,
        run: true,
        filePath: '',
        date: new Date(Date.now()).toUTCString(),
      },
    });
    return { message: 'Archive data loaded successfully', success: true, error: '' };
  } catch (error: any) {
    return { message: "There's no data to get", success: false, error };
  }
}
export async function fetchJs(outputDir: string = PROJECT_DIR): Promise<{
  message: string;
  success: boolean;
  error: any;
}> {
  const command = `cat "${path.join(
    outputDir,
    'waybackurls_archive.txt',
  )}" | grep ".js" > ${path.join(outputDir, 'waybackurls_js.txt')}`;
  try {
    // Check if JS file exists
    const jsFile = path.join(outputDir, 'waybackurls_js.txt');
    if (!fs.existsSync(jsFile)) {
      // Create empty file if it doesn't exist
      fs.writeFileSync(jsFile, '');
    }
    const numberOfJsFiles = await countLines(jsFile);
    const db = connectJson(path.join(`${outputDir}/details.json`));
    await db.update({
      js: {
        result: numberOfJsFiles,
        run: true,
        filePath: '',
        date: new Date(Date.now()).toUTCString(),
      },
    });
    return { message: 'JS files loaded successfully', success: true, error: '' };
  } catch (error: any) {
    return { message: "There's no data to get", success: false, error };
  }
}
export async function parameter(outputDir: string = PROJECT_DIR): Promise<{
  message: string;
  success: boolean;
  error: any;
}> {
  const command = `cat "${path.join(
    outputDir,
    'waybackurls_archive.txt',
  )}" | grep "=" > ${path.join(outputDir, 'waybackurls_parameter.txt')}`;
  try {
    // Check if params file exists
    const paramsFile = path.join(outputDir, 'waybackurls_params.txt');
    if (!fs.existsSync(paramsFile)) {
      // Create empty file if it doesn't exist
      fs.writeFileSync(paramsFile, '');
    }
    const numberOfParams = await countLines(paramsFile);
    const db = connectJson(path.join(`${outputDir}/details.json`));
    await db.update({
      params: {
        result: numberOfParams,
        run: true,
        filePath: '',
        date: new Date(Date.now()).toUTCString(),
      },
    });
    return { message: 'Parameters loaded successfully', success: true, error: '' };
  } catch (error: any) {
    return { message: "There's no data to get", success: false, error };
  }
}
