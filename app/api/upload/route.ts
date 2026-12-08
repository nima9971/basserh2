
import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { Buffer } from 'buffer';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { image, filename } = body;

    if (!image || !filename) {
      return NextResponse.json({ error: 'Missing image data' }, { status: 400 });
    }

    // Remove the data URL prefix (e.g., "data:image/webp;base64,")
    const base64Data = image.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(base64Data, 'base64');

    // Define the upload directory (public/uploads)
    const uploadDir = path.join((process as any).cwd(), 'public', 'uploads');

    // Ensure the directory exists
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    // Create a unique filename to prevent overwrites
    const timestamp = Date.now();
    const uniqueFilename = `${timestamp}-${filename}`;
    const filePath = path.join(uploadDir, uniqueFilename);

    // Write file to disk
    fs.writeFileSync(filePath, buffer);

    // Return the CDN URL
    // NOTE: Ensure your DNS (cdn.basserh.com) points to this server's IP
    const cdnBase = 'https://cdn.basserh.com'; 
    const publicUrl = `${cdnBase}/uploads/${uniqueFilename}`;

    return NextResponse.json({ url: publicUrl });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
