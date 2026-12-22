import express from "express";
import Thread from "../models/Thread.js";
import getOpenAIAPIResponse from "../utils/openai.js"

const router = express.Router();

router.post("/test", async(req,res)=>{
    try{
        const thread = new Thread({threadId : req.body.threadId, title:req.body.title, messages:req.body.messages});
        //console.log("thread", thread); this would be the whole document that is created.
        const response = await thread.save();
        //console.log("response", response);
        res.status(201).json(response);

    }catch(err){
        console.log(err);
        res.status(500).json({error : "failed to save thread"})
    }
})

//route to get all the threadinformation
router.get("/thread", async(req,res)=>{
    try{
       const threads = await Thread.find({}).select("threadId title updatedAt _id").sort({updatedAt : -1});
       console.log("threads - ", threads);
       res.status(200).json(threads);   //Sends an HTTP response containing JSON to the client that made the request.
    }catch(err){
        console.log(err);
        res.status(500).json({error : "failed to fetch"})
    }
})

//route to get the specific thread conversation -messages
router.get("/thread/:threadId", async(req,res)=>{
    const {threadId} = req.params;
    try{
        const thread = await Thread.findOne({threadId}); //findOne() expects a query filter object.
        if(!thread){
            return res.status(404).json({error: "chat not found"})
        }
        res.status(200).json(thread.messages);
    }catch(err){
        console.log(err);
        res.status(500).json({error : "failed to fetch the chat"})
    }
})

// Delete a specific thread
router.delete("/thread/:threadId", async (req, res) => {
    const { threadId } = req.params;
    try {
        const deletedThread = await Thread.findOneAndDelete({ threadId });
        if (!deletedThread) {
            return res.status(404).json({
                error: "Chat not found"
            });
        }
        res.status(200).json({
            success: "Chat deleted"
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: "Failed to delete chat"
        });
    }
});

//route to create a conversation
router.post("/chat", async (req, res) => {
    const { threadId, message } = req.body;

    if (!threadId || !message) {
        return res.status(400).json({
            error: "Missing required fields"
        });
    }

    try {
        let thread = await Thread.findOne({ threadId });

        if (!thread) {
            thread = new Thread({
                threadId,
                title: message,
                messages: [
                    { role: "user", content: message }
                ]
            });
        } else {
            thread.messages.push({
                role: "user",
                content: message
            });
        }

        const assistantReply = await getOpenAIAPIResponse(message);

        thread.messages.push({
            role: "assistant",
            content: assistantReply
        });

        thread.updatedAt = new Date();

        await thread.save();

        res.json({ reply: assistantReply });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            error: "Something went wrong"
        });
    }
});

export default router;