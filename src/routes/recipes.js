const express = require("express");
const prisma = require("../lib/prisma");

const router = express.Router();

// Create a new recipe
router.post("/", async (req, res) => {
  try {
    const {
      title,
      description,
      ingredients,
      cookTime,
      servings,
      category,
      imageUrl,
      userId,
    } = req.body;

    if (!title || !ingredients || !instructions || !cookTime || !userId) {
      return res.status(400).json({
        error:
          "title, ingredients, instructions, cookTime, and userId are required.",
      });
    }

    // Verify the user exists
    const user = await prisma.user.findUnique({
        where: { id: parseInt(userId) },
    })

    if (!user) {
        return res.status(404).json({ error: "User not found. Cannot create recipe without a valid user." })
    }

    const recipe = await prisma.recipe.create({
        data: {
            title,
            description,
            ingredients,
            instructions,
            cookTime: parseInt(cookTime),
            servings: servings ? parseInt(servings) : 4,
            category,
            imageUrl,
            userId: parseInt(userId),
        },
        include: {
            user: {
                select: { id: true, name: true }
            }
        }
    })

    res.status(201).json(recipe)
  } catch (error) {
    console.error("Error creating recipe:", error)
    res.status(500).json({ error: "Failed to create recipe." })
  }
});
