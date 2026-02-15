// import express from "express";
// import { getDB } from "../config/db.js";

// const router = express.Router();


// router.post("/books", async (req, res) => {
//   try {
//     const db = getDB();

//     await db.createCollection("books", {
//       validator: {
//         $jsonSchema: {
//           bsonType: "object",
//           required: ["title"],
//           properties: {
//             title: {
//               bsonType: "string",
//               minLength: 1,
//               description: "title must be string"
//             }
//           }
//         }
//       }
//     });

//     res.status(201).json({
//       message: "books collection created with validation"
//     });

//   } catch (error) {
//     res.status(400).json({
//       error: error.message
//     });
//   }
// });


  
// router.post("/authors", async (req, res) => {
//   try {
//     const db = getDB();

//     const authorData = {
//       name: "Naguib Mahfouz",
//       country: "Egypt"
//     };

//     const result = await db
//       .collection("authors")
//       .insertOne(authorData);

//     res.status(201).json({
//       message: "Authors collection created implicitly",
//       insertedId: result.insertedId
//     });

//   } catch (err) {
//     res.status(500).json({
//       message: err.message
//     });
//   }
// });

// router.post("/logs/capped", async (req, res) => {
//   try {
//     const db = getDB();

//     await db.createCollection("logs", {
//       capped: true,
//       size: 1024 * 1024 // 1MB
//     });

//     res.status(201).json({
//       message: "Capped collection 'logs' created with size 1MB"
//     });

//   } catch (err) {
//     res.status(400).json({
//       message: err.message
//     });
//   }
// });

// router.post("/books/index", async (req, res) => {
//     try {
//         const db = getDB()
//         const result = await db.collection("books").createIndex({title : 1});
//         res.status(201).json({
//             message:"Index on title created successfully",
//            indexName: result,
//         })
//     } catch (err){res.status(400).json({message: err.message})}
// })

// router.post("/books", async (req,res) => {
//     try {
//         const db = getDB()
//         const bookData ={title: req.body.title};
//         const result = await db.collection("books").insertOne(bookData)
//         res.status(200).json({message:"book inserted", insertedId: result.insertedId})

//     } catch(err) {res.status(400).json({message: err.message})}
// })

// router.post("/books/batch", async (req,res) => {
//     try{
//     const db = getDB()
//     const booksData = req.body
//     const result = await db.collection("books").insertMany(booksData)
//     res.status(200).json({message: "books inserted", insertedId: result.insertedIds, insertedCount: result.insertedCount})

//     } catch (err) {res.status(400).json({message: err.message})}
// })

// router.post("/logs" , async (req,res) => {
//     try{
//         const db = getDB()
//         const logData = {
//             message: req.body.message,
//             level: req.body.level || "info",
//             createdAt: new Date()

//         };
//         const result = await db.collection("logs").insertOne(logData)
//         res.status(200).json({message: "log added",insertedId: result.insertedId}) 
//     } catch (err){res.status(400).json({message: err.message})}
// })

// router.patch("/books/:title", async (req ,res) =>{
//     try{
//         const db = getDB()
//         const bookTitle = req.params.title;
//         const result = await db.collection("books").updateOne(
//             {title: bookTitle},
//         {$set: {year: 2022}}
//         );    if (result.matchedCount === 0) {
//       return res.status(404).json({
//         message: "Book not found"
//       });
//     }

 
//     res.status(200).json({
//       message: "Book updated successfully"
//     });


//     }catch (err) {
//     res.status(500).json({
//       message: err.message
//     });
//   }
// })

// router.get("books/title", async (req , res) => {
//     try{
//         const db = getDB()
//        const bookTitle = req.query.title;
// if(!bookTitle){
//     return res.status(400).json({ message: "Title query parameter is required"})
// }
//         const book = await db.collection("books").findOne({title: bookTitle})
//         if (!book){return res.status(404).json({message: "book not found"})}
//         res.status(200).json(book)
//     }catch(err){res.status(500).json({message: err.message})}
// })

// router.get("books/year", async (req,res) => {
//     try{
//         const db = getDB()
//         const fromYear = Number( req.query.from);
//         const toYear = Number(req.query.to);
//         if(!fromYear || !toYear) {
//             return res.status(400).json({message:"from and to query parameters are required"})
//         }
//         const books = await db.collection("books").find({
//             year: {
//                 $gte: fromYear,
//                 $ite: toYear,
//             }
//         }).toArray()
//         res.status(200).json(books);

//         router.get("books/genre", async (req,res) => {
//             try {
//                 const db = getDB()
//                 const genre = req.query.genre
//                 if (!genre) {res.status(400).json({message: "genre query parameter is required"})}
//                 const books = db.collection("books").find({
//                     genre: genre
//                 }).toArray();
//                    res.status(200).json(books);
//             }catch(err){res.status(400).json({message: err.message})}
//         })


//     }catch (err){res.status(500).json({message: err.message})}
// })


// router.get("/books/skip-limit", async (req, res) => {
//   try {
   
//     const db = getDB();

   
//     const books = await db
//       .collection("books")

    
//       .find({})
//       .sort({ year: -1 })

     
//       .skip(2)

    
//       .limit(3)

     
//       .toArray();

  
//     res.status(200).json(books);

//   } catch (err) {
//     res.status(500).json({
//       message: err.message
//     });
//   }
// });

// router.get("/books/year-integer", async (req,res) => {
//     try {
//         const db = getDB()
//         const result = await db.collection("books").find(
//             {year : {$type: int}}
//         ).toArray()
//         res.status(200).json(result)

//     } catch (err){res.status(400).json({message: err.message})}
// });

// router.get("/books/exclude-genres", async (req,res) => {
//     try{
//         const db = getDB()
//         const books = await db.collection("books").find({
//             genres: {$nin: ["Horror","Science fiction"]}
//         }).toArray()
//         res.status(200).json(books)
//     } catch(err){res.status(500).json({message: err.message})}
// })

// router.delete("/books/before-year", async (req,res) => {
//     try {
//         const db = getDB()
//         const year = Number(req.query.year)
//         const result = await db.collection("books").deleteMany({
// year: {$lt: year}
//         })
//         res.status(200).json({
//             message: "books deleted",
//             deletedCount: res.deletedCount
//         })
//     } catch(err) {res.status(500).json()}
// })

// router.get("/books/aggregate", async (req,res) => {
//     try{
//         const db = getDB()
//         const books = await db.collection("books").aggregate([{
//             $match: { year: {$gt: 2000}}
//         },
//     {$sort: {year: -1}}
//     ]).toArray()
//     res.status(200).json({count: books.length, data: books})
//     } catch (err) {res.status(500).json({message: err.message})}
// });

// router.get("/books/aggregate2", async (req,res) => {
//     try{
//         const db = getDB()
//         const books = await db.collection("books").aggregate([{
//             $match: {year: {$gt:2000}}
//         },
//     {$project: {
//         _id: 0,
//         title:1,
//         author:1,
//         year:1,
//     }}
//     ]).toArray()
//   res.status(200).json({
//       count: books.length,
//       data: books
//     });

//     } catch (err){res.status(500).json({message: err.message})}
// } )

// router.get("/books/aggregate3", async (req,res) => {
//     try{
//         const db = getDB
//         const books = await db.collection("books").aggregate([{
//             $unwind: "$genres"
//         },
//     { $project: {
//           _id: 0,
//           title: 1,
//           genre: "$genres"}}
//     ]).toArray()
//     res.status(200).json({
//       count: books.length,
//       data: books
//     });
//     } catch (err){res.status(500).json({message: err.message})}
// } )

// router.get("/books/aggregate4", async (req, res) => {
//   try {
//     const db = getDB();

//     const result = await db.collection("books").aggregate([
//       {
       
//         $lookup: {
//           from: "logs",         
//           localField: "title",   
//           foreignField: "bookTitle", 
//           as: "logs"          
//         }
//       }
//     ]).toArray();

//     res.status(200).json({
//       count: result.length,
//       data: result
//     });

//   } catch (error) {
//     res.status(500).json({
//       error: error.message
//     });
//   }
// });


// export default router;
