import { glob } from "glob";
import fs from "fs";
import path from "path";

const SUPPORTED_EXT = [
  ".js", ".ts", ".jsx", ".tsx", ".json",
  ".py", ".java", ".go", ".rs", ".php"
];

export async function scanProjectFiles(folderPath) {
    const ignoreDirs = ["node_modules", ".git", "dist", "build"];

    // Use await glob()
    const filePaths = await glob(`${folderPath}/**/*.*`, {
        ignore: ignoreDirs.map(dir => `${folderPath}/**/${dir}/**`)
    });

    const codeFiles = filePaths.filter(f =>
        SUPPORTED_EXT.includes(path.extname(f).toLowerCase())
    );

    return codeFiles.map(file => ({
        path: file,
        content: fs.readFileSync(file, "utf-8")
    }));
}
