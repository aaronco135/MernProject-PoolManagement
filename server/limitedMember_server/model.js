const mongoose = require('mongoose');

const Member_Action = new mongoose.Schema({
    email: { required: true, type: String },
    entry_number: { required: true, type: Number },
    entry_left: { type: Number }
});

// Pre-save hook to calculate entry_left
Member_Action.pre('save', function (next) {
    this.entry_left = 10 - this.entry_number;
    next();
});

const member = mongoose.model("limitedMember", Member_Action);

module.exports = member;
