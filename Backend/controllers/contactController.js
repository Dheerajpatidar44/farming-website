import Contact from "../models/contactModel.js";
import { sendContactAdminNotification, sendContactThankYouMail } from "../utils/contactEmail.js";
import { sendNotification } from "../config/sendNotification.js";

const submitContact = async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();

    await sendContactAdminNotification(req.body);
    await sendContactThankYouMail(req.body);
    await sendNotification({
      title: "New Contact Message",
      message: `${contact.name || "A user"} sent a contact inquiry`,
      type: "contact",
      targetRole: "admin",
      meta: {
        contactId: contact._id,
        name: contact.name || "",
        email: contact.email || "",
        phone: contact.phone || "",
      },
    });

    res.status(200).json({ message: "Message saved and emails sent" });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ message: "Submission failed", error: error.message });
  }
};

const getAllContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json(contacts);
  } catch (error) {
    console.error("Error fetching contacts:", error);
    res.status(500).json({ message: "Failed to fetch contacts", error: error.message });
  }
};

export { submitContact, getAllContacts };
