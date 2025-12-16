const { z } = require("zod");

const signupSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 chars"),
});

const signinSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(6),
});

module.exports = {
  signupSchema,
  signinSchema,
};
