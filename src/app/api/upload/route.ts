import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";

const MAX_SIZE = 2 * 1024 * 1024;

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    return NextResponse.json({ message: "Please sign in first" }, { status: 401 });
  }

  const formData = await request.formData();
  const image = formData.get("image");

  if (!(image instanceof File) || !image.type.startsWith("image/")) {
    return NextResponse.json({ message: "Please choose an image file" }, { status: 400 });
  }

  if (image.size > MAX_SIZE) {
    return NextResponse.json({ message: "Image must be smaller than 2 MB" }, { status: 400 });
  }

  const body = new FormData();
  body.append("image", image);

  try {
    const res = await fetch(`https://api.imgbb.com/1/upload?key=${process.env.IMGBB_API_KEY}`, {
      method: "POST",
      body,
    });
    const data = await res.json();

    if (!res.ok || !data.success) {
      return NextResponse.json({ message: "Image upload failed, please try again" }, { status: 502 });
    }

    return NextResponse.json({ url: data.data.url });
  } catch {
    return NextResponse.json({ message: "Image upload failed, please try again" }, { status: 502 });
  }
}
