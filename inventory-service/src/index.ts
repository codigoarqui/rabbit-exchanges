import express, { Express, Request, Response } from 'express';
import { RabbitMqMessageConsumer } from './infrastructure/messaging/RabbitMqMessageConsumer';

const app: Express = express();
app.use(express.json());

const start = async ()=> {
    const consumer = new RabbitMqMessageConsumer()
    await consumer.connect()
    await consumer.setupConsumer('order_events', 'inventory_queue', 'order.inventory.*')

    consumer.consume('inventory_queue', (data) => {
        console.log('[Inventory Service] Inventario reservado para la orden:')
        console.log(data)
    })
}

start()

app.post('/reserve', (req: Request, res: Response) => {
    console.log('[Inventory Service http request] Reserve request:', req.body);
    res.json({ success: true, message: 'Inventario reservado' });
});

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Inventory Service running on port ${PORT}`);
});
