import express from 'express';
import Flight from '../models/Flight.js';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const { from, to, date, class: flightClass } = req.query;
        let query = {};

        if (from) {
            query['departure.city'] = new RegExp(from, 'i');
        }
        if (to) {
            query['arrival.city'] = new RegExp(to, 'i');
        }

        const flights = await Flight.find(query);
        res.json(flights);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const flight = await Flight.findById(req.params.id);
        if (!flight) {
            return res.status(404).json({ message: 'Flight not found' });
        }
        res.json(flight);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const flight = new Flight(req.body);
        const newFlight = await flight.save();
        res.status(201).json(newFlight);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

export default router;
