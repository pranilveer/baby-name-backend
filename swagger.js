const swaggerJSDoc = require('swagger-jsdoc');

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Baby Names API',
    version: '1.0.0',
    description: 'A public RESTful API for suggesting Indian baby names with categorization and search functionality.',
  },
  servers: [
    {
      url: 'http://localhost:5000/api',
      description: 'Development server',
    },
  ],
};

const options = {
  swaggerDefinition,
  apis: [], // We'll use JSDoc comments in routes for endpoint definitions
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = (app) => {
  const swaggerUi = require('swagger-ui-express');
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};

/**
 * @swagger
 * /categories:
 *   get:
 *     summary: Get all categories
 *     description: Retrieves a list of all baby name categories, sorted by display order and name.
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: A list of categories
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                       name:
 *                         type: string
 *                       displayName:
 *                         type: string
 *                       emoji:
 *                         type: string
 *                       gender:
 *                         type: string
 *                       displayOrder:
 *                         type: number
 *                       createdAt:
 *                         type: string
 *                       updatedAt:
 *                         type: string
 *                 count:
 *                   type: number
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 error:
 *                   type: string
 */

/**
 * @swagger
 * /names/{gender}/{subcategory}:
 *   get:
 *     summary: Get names by gender and subcategory
 *     description: Retrieves a paginated list of names filtered by gender and subcategory, sorted by popularity.
 *     tags: [Names]
 *     parameters:
 *       - in: path
 *         name: gender
 *         required: true
 *         schema:
 *           type: string
 *           enum: [boy, girl, unisex, all]
 *         description: Gender of the names (boy, girl, unisex, or all)
 *       - in: path
 *         name: subcategory
 *         required: true
 *         schema:
 *           type: string
 *         description: Subcategory of the names (e.g., god-mythology, traditional)
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *         description: Number of names per page
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *     responses:
 *       200:
 *         description: A list of names
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                       name:
 *                         type: string
 *                       meaning:
 *                         type: string
 *                       origin:
 *                         type: string
 *                       region:
 *                         type: string
 *                       pronunciation:
 *                         type: string
 *                       popularity:
 *                         type: number
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     current:
 *                       type: number
 *                     total:
 *                       type: number
 *                     count:
 *                       type: number
 *                     totalRecords:
 *                       type: number
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 error:
 *                   type: string
 */

/**
 * @swagger
 * /names/search:
 *   get:
 *     summary: Search names
 *     description: Searches names by query string, optionally filtered by gender and category.
 *     tags: [Names]
 *     parameters:
 *       - in: query
 *         name: q
 *         required: true
 *         schema:
 *           type: string
 *         description: Search query for name or meaning
 *       - in: query
 *         name: gender
 *         schema:
 *           type: string
 *           enum: [boy, girl, unisex, all]
 *         description: Filter by gender
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter by subcategory
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *         description: Number of names per page
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number
 *     responses:
 *       200:
 *         description: A list of matching names
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                       name:
 *                         type: string
 *                       meaning:
 *                         type: string
 *                       origin:
 *                         type: string
 *                       region:
 *                         type: string
 *                       pronunciation:
 *                         type: string
 *                 pagination:
 *                   type: object
 *                   properties:
 *                     current:
 *                       type: number
 *                     total:
 *                       type: number
 *                     count:
 *                       type: number
 *                     totalRecords:
 *                       type: number
 *       400:
 *         description: Missing search query
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 error:
 *                   type: string
 */

/**
 * @swagger
 * /health:
 *   get:
 *     summary: Health check
 *     description: Checks the server status and MongoDB connection.
 *     tags: [Health]
 *     responses:
 *       200:
 *         description: Server is healthy
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 uptime:
 *                   type: number
 *                 message:
 *                   type: string
 *                 timestamp:
 *                   type: number
 *                 database:
 *                   type: string
 *                   enum: [connected, disconnected]
 *       503:
 *         description: Service unavailable
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 uptime:
 *                   type: number
 *                 message:
 *                   type: string
 *                 timestamp:
 *                   type: number
 *                 database:
 *                   type: string
 *                   enum: [error]
 */