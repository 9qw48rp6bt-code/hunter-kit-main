import { execSync } from 'child_process';
import path from 'path';
import fs from 'fs';
import { CurrentOS, toolPath } from '../util';
import { PROJECT_DIR } from '../api/project';
import { connectJson } from '../db/connect';
import { countLines } from '../results/countResults';

export async function findSecret(outputDir: string = PROJECT_DIR): Promise<{
  message: string;
  success: boolean;
  error: any;
}> {
  try {
    // Check if secrets file exists
    const secretsFile = path.join(outputDir, 'secrets.txt');
    if (!fs.existsSync(secretsFile)) {
      // Create empty file if it doesn't exist
      fs.writeFileSync(secretsFile, '');
    }
    const numberOfUrls = await countLines(secretsFile);
    const db = connectJson(path.join(`${outputDir}/details.json`));
    await db.update({
      findSecrets: {
        result: numberOfUrls,
        run: true,
        filePath: '',
        date: new Date(Date.now()).toUTCString(),
      },
    });
    return { message: 'Secrets scan completed', success: true, error: null };
  } catch (error) {
    console.error('Error occurred:', error);
    return { message: 'Error', success: false, error };
  }
}

export async function extraLinks(outputDir: string = PROJECT_DIR): Promise<{
  message: string;
  success: boolean;
  error: any;
}> {
  try {
    // Check if extra links file exists
    const extraLinksFile = path.join(outputDir, 'extra_links.txt');
    if (!fs.existsSync(extraLinksFile)) {
      // Create empty file if it doesn't exist
      fs.writeFileSync(extraLinksFile, '');
    }
    const numberOfUrls = await countLines(extraLinksFile);
    const db = connectJson(path.join(`${outputDir}/details.json`));
    await db.update({
      extraLinks: {
        result: numberOfUrls,
        run: true,
        filePath: '',
        date: new Date(Date.now()).toUTCString(),
      },
    });
    return { message: 'Extra links scan completed', success: true, error: null };
  } catch (error) {
    console.error('Error occurred:', error);
    return { message: 'Error', success: false, error };
  }
}
