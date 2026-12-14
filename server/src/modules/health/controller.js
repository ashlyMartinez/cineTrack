import { HealthService } from "./service.js";

export const HealthController = { 
    async getHealth(req, res) {
        try{
            const db = await HealthService.checkDatabase();

            res.status(200).json({
                success: true,
                service: 'cinetrack-backend',
                database: db.status,
                timestamp: new Date().toISOString(),
            });

        }catch (error) {
            res.status(500).json({
                success: false,
                service: 'cinetrack-backend',
                database: 'disconnected',
                error: error.message,
            });
        }
    },
};