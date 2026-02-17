import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/app/lib/prisma";

export async function GET(req: NextRequest) {
  const name = req.nextUrl.searchParams.get("name");

  if (name) {
    const character = await prisma.character.findUnique({ where: { name } });
    if (!character) {
      return NextResponse.json(
        { error: "Character not found" },
        { status: 404 }
      );
    }
    return NextResponse.json(character);
  }

  const characters = await prisma.character.findMany({
    orderBy: { name: "asc" },
  });
  return NextResponse.json(characters);
}

// POST /api/characters — add a new character
export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, description, image } = body as {
    name?: string;
    description?: string;
    image?: string;
  };

  if (!name || !description) {
    return NextResponse.json(
      { error: "name and description are required" },
      { status: 400 }
    );
  }

  // Check if name already exists
  const existing = await prisma.character.findUnique({ where: { name } });
  if (existing) {
    return NextResponse.json(
      { error: "Character already exists. Use PATCH to update." },
      { status: 409 }
    );
  }

  const character = await prisma.character.create({
    data: { name, description, image: image ?? "" },
  });
  return NextResponse.json(character, { status: 201 });
}

// PATCH /api/characters — update an existing character by name
export async function PATCH(req: NextRequest) {
  const body = await req.json();
  const { name, description, image } = body as {
    name?: string;
    description?: string;
    image?: string;
  };

  if (!name) {
    return NextResponse.json(
      { error: "name is required to identify the character" },
      { status: 400 }
    );
  }

  const existing = await prisma.character.findUnique({ where: { name } });
  if (!existing) {
    return NextResponse.json(
      { error: "Character not found" },
      { status: 404 }
    );
  }

  const character = await prisma.character.update({
    where: { name },
    data: {
      ...(description !== undefined && { description }),
      ...(image !== undefined && { image }),
    },
  });
  return NextResponse.json(character);
}

// DELETE /api/characters?name=X — delete a character by name
export async function DELETE(req: NextRequest) {
  const name = req.nextUrl.searchParams.get("name");

  if (!name) {
    return NextResponse.json(
      { error: "name query param is required" },
      { status: 400 }
    );
  }

  const existing = await prisma.character.findUnique({ where: { name } });
  if (!existing) {
    return NextResponse.json(
      { error: "Character not found" },
      { status: 404 }
    );
  }

  await prisma.character.delete({ where: { name } });
  return NextResponse.json({ message: `Deleted ${name}` });
}
