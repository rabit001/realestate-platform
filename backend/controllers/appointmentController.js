const Appointment = require("../models/Appointment");
const Property = require("../models/Property");
const mongoose = require("mongoose");
const createAppointment = async (req, res) => {
    try {
        const {
            property,
            guestName,
            guestEmail,
            guestPhone,
            appointmentDate,
            message
        } = req.body;

        if (!property || !appointmentDate) {
            return res.status(400).json({
                message: "Property and appointment date are required"
            });
        }

        if (!mongoose.Types.ObjectId.isValid(property)) {
            return res.status(400).json({
                message: "Invalid property ID"
            });
        }

        const propertyExists = await Property.findById(property);

        if (!propertyExists) {
            return res.status(404).json({
                message: "Property not found"
            });
        }

        const bookingDate = new Date(appointmentDate);

        if (Number.isNaN(bookingDate.getTime()) || bookingDate <= new Date()) {
            return res.status(400).json({
                message: "Appointment date must be a valid future date"
            });
        }

        if (!req.user) {
            if (!guestName || !guestEmail || !guestPhone) {
                return res.status(400).json({
                    message: "Guest name, email and phone are required"
                });
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(guestEmail.trim())) {
                return res.status(400).json({
                    message: "Please provide a valid guest email"
                });
            }
        }

        const appointment = await Appointment.create({
            property,
            user: req.user ? req.user._id : null,
            guestName: req.user ? null : guestName,
            guestEmail: req.user ? null : guestEmail,
            guestPhone: req.user ? null : guestPhone,
            appointmentDate: bookingDate,
            message
        });

        res.status(201).json({
            message: "Appointment booked successfully",
            appointment
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to create appointment"
        });
    }
};

const getMyAppointments = async (req, res) => {
    try {
        const appointments = await Appointment.find({
            user: req.user._id
        })
            .populate("property", "title location price images")
            .sort({ createdAt: -1 });

        res.status(200).json({
            count: appointments.length,
            appointments
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch appointments"
        });
    }
};

const cancelAppointment = async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid appointment ID"
            });
        }

        const appointment = await Appointment.findById(id);

        if (!appointment) {
            return res.status(404).json({
                message: "Appointment not found"
            });
        }

        if (!appointment.user || appointment.user.toString() !== req.user._id.toString()) {
        return res.status(403).json({
            message: "You are not allowed to cancel this appointment"
        });
    }

        if (appointment.status === "cancelled") {
            return res.status(400).json({
                message: "Appointment is already cancelled"
            });
        }

        appointment.status = "cancelled";
        await appointment.save();

        res.status(200).json({
            message: "Appointment cancelled successfully",
            appointment
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to cancel appointment"
        });
    }
};

module.exports = {
    createAppointment,
    getMyAppointments,
    cancelAppointment
};
