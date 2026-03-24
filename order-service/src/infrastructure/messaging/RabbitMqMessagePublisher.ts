import { ChannelModel, ConfirmChannel, connect } from "amqplib"

export class RabbitMqMessagePublisher {
    private connection: ChannelModel
    private channel: ConfirmChannel
    private exchangeName: string
    private exchangeType: string

    constructor(){
        this.connection = null
        this.channel = null
        this.exchangeName = ''
        this.exchangeType = ''
    }
    
    public async connect(): Promise<void>{
        this.connection = await connect('amqp://localhost')
        this.channel = await this.connection.createConfirmChannel()
    }

    public async publish(queue: string, message: any): Promise<void>{
        await this.channel.assertQueue(queue, {durable: true})
        this.channel.sendToQueue(
            queue,
            Buffer.from(JSON.stringify(message)),
            {persistent: true}
        )
        await this.channel.waitForConfirms()
    }

    public async setupExchange(name: string, type: string){
        this.exchangeName = name
        this.exchangeType = type
        await this.channel.assertExchange(name, type, {durable: true})
    }

    public async publishToExchange(routingKey: string, message: any): Promise<void> {
        this.channel.publish(
            this.exchangeName,
            routingKey,
            Buffer.from(JSON.stringify(message)),
            { persistent: true }
        )
        await this.channel.waitForConfirms()
    }

    public async close(): Promise<void>{
        await this.connection.close()
    }
}