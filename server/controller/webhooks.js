import { Webhook } from "svix";
import User from "../models/User.js";

/*
=========================================================
@desc    Clerk Webhook Handler for LEO Careers User Sync
=========================================================
*/
export const clerkWebhooks = async (req, res) => {
  try {
    // Verify Webhook Secret from Clerk Dashboard
    const webhook = new Webhook(process.env.CLERK_WEBHOOK_SECRET);
    const reqBody = req.body;

    if (!reqBody) {
      return res.status(400).json({ error: "Empty request payload received." });
    }

    const { data, type } = reqBody;

    if (!data || !type) {
      return res.status(400).json({ error: "Malformed LEO Careers webhook data." });
    }

    // Verify SVIX headers for security
    await webhook.verify(JSON.stringify(reqBody), {
      "svix-id": req.headers["svix-id"],
      "svix-timestamp": req.headers["svix-timestamp"],
      "svix-signature": req.headers["svix-signature"],
    });

    switch (type) {
      case "user.created": {
        const userData = {
          _id: data.id,
          email: data.email_addresses[0]?.email_address || "",
          name: `${data.first_name || ""} ${data.last_name || ""}`.trim() || "LEO Careers User",
          image: data.image_url,
          resume: "",
        };
        await User.create(userData);
        console.log(`[LEO Careers] New user synced: ${userData.name}`);
        return res.status(201).json({ success: true });
      }

      case "user.updated": {
        const userData = {
          email: data.email_addresses[0]?.email_address || "",
          name: `${data.first_name || ""} ${data.last_name || ""}`.trim(),
          image: data.image_url,
        };
        await User.findByIdAndUpdate(data.id, userData);
        console.log(`[LEO Careers] User profile updated: ${data.id}`);
        return res.json({ success: true });
      }

      case "user.deleted": {
        await User.findByIdAndDelete(data.id);
        console.log(`[LEO Careers] User record purged: ${data.id}`);
        return res.json({ success: true });
      }

      default:
        return res.status(202).json({ message: "Ignored LEO Careers unhandled event type" });
    }
  } catch (error) {
    console.error(`[LEO Careers Webhook Error]: ${error.message}`);
    res.status(500).json({ 
      success: false, 
      message: "LEO Careers Authentication Sync Error: " + error.message 
    });
  }
};