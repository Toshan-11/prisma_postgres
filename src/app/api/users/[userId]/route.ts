import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

interface Params {
  params: Promise<{ id: string }>;
}

// ✅ GET single user
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  try {
    const { userId } = await params;

    if (!userId) {
      return NextResponse.json({
        error: "Must specify User Id",
        success: false,
      },
        { status: 404 });
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    return NextResponse.json(
      {
        message: "User fetched successfully",
        data: user,
        success: true,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to fetch user",
      },
      { status: 500 }
    );
  }
}

// ✅ UPDATE user (PUT / PATCH)
export async function PUT(
  request: NextRequest,
  { params }: { params:Promise< { userId: string }> }
) {
  try {
    const { userId } = await params;
    const body = await request.json();

    if (!userId) {
      return NextResponse.json(
        {
          error: "Must specify User Id",
          success: false,
        },
        { status: 400 }
      );
    }

    const existingUser = await prisma.user.findUnique({
      where: { id: userId },
    }); 

    if (!existingUser) {
      return NextResponse.json(
        {
          error: "User not found",
          success: false,
        },
        { status: 404 }
      );
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: body, // PUT or PATCH data
    });

    return NextResponse.json(
      {
        message: "User updated successfully",
        data: updatedUser,
        success: true,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to update user",
        success: false,
      },
      { status: 500 }
    );
  }
}

// ✅ DELETE user
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ userId: string }> }
) {
  try {
    const { userId } = await params;

    if (!userId) {
      return NextResponse.json(
        {
          error: "Must specify User Id",
          success: false,
        },
        { status: 404 }
      );
    }

    await prisma.user.delete({
      where: { id: userId },
    });

    return NextResponse.json(
      {
        message: "User deleted successfully",
        success: true,
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to delete user",
        success: false,
      },
      { status: 500 }
    );
  }
}