export interface Car {
    id: string;
    name: string;
    price: number;
    image: string;
}

export interface CarListResponse {
    cars: Car[];
    total: number;
}
