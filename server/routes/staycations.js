import express from 'express';
import Staycation from '../models/Staycation.js';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const { city, type, minPrice, maxPrice, capacity } = req.query;
        let query = {};

        if (city) {
            query['location.city'] = new RegExp(city, 'i');
        }
        if (type) {
            query.type = type;
        }
        if (minPrice || maxPrice) {
            query.pricePerNight = {};
            if (minPrice) query.pricePerNight.$gte = Number(minPrice);
            if (maxPrice) query.pricePerNight.$lte = Number(maxPrice);
        }
        if (capacity) {
            query.capacity = { $gte: Number(capacity) };
        }

        const staycations = await Staycation.find(query);
        res.json(staycations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const staycation = await Staycation.findById(req.params.id);
        if (!staycation) {
            return res.status(404).json({ message: 'Staycation not found' });
        }
        res.json(staycation);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const staycation = new Staycation(req.body);
        const newStaycation = await staycation.save();
        res.status(201).json(newStaycation);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

export default router;
