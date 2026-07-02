import { prisma } from "@projecthub/db";

export const authPlaceholder = async (c, next) => {
  try {
    let user = await prisma.user.findFirst();

    if (!user) {
      user = await prisma.user.create({
        data: {
          name: "Dummy User",
          email: "dummy@example.com",
        },
      });
    }

    c.set("userId", user.id);
    await next();
  } catch (error) {
    return c.json({
      success: false,
      message: "Authentication placeholder failure",
      errors: [error.message],
    }, 500);
  }
};
