import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { CarListScreen } from './CarListScreen';

// Mock the navigation module
jest.mock('@react-navigation/native', () => ({
    useNavigation: () => ({
        navigate: jest.fn(),
        setOptions: jest.fn(),
    }),
    useRoute: () => ({
        params: {},
    }),
}));

// Mock the require for the placeholder image
jest.mock('../../assets/car-placeholder.png', () => 'car-placeholder.png');

describe('CarListScreen', () => {
    beforeEach(() => {
        // Clear all mocks before each test
        jest.clearAllMocks();
    });

    it('renders correctly', () => {
        const { getByText, getAllByTestId } = render(<CarListScreen />);

        // Check if title is rendered
        expect(getByText('Available Cars')).toBeTruthy();

        // Check if car list is rendered with correct number of items
        const carItems = getAllByTestId('car-item');
        expect(carItems).toHaveLength(6); // We have 6 sample cars
    });

    it('displays car details correctly', () => {
        const { getAllByTestId } = render(
            <CarListScreen navigation={mockNavigation} route={mockRoute} />
        );

        // Get all car names and prices
        const carNames = getAllByTestId('car-name');
        const carPrices = getAllByTestId('car-price');

        // Check first car details
        expect(carNames[0].props.children).toBe('Mercedes-Benz AMG GT');
        expect(carPrices[0].props.children).toBe('$199/day');
    });

    it('handles image loading errors correctly', () => {
        const { getAllByTestId } = render(
            <CarListScreen navigation={mockNavigation} route={mockRoute} />
        );

        // Get all car images
        const carImages = getAllByTestId('car-image');

        // Simulate image error on first car
        fireEvent(carImages[0], 'error', {
            nativeEvent: { error: 'Failed to load image' }
        });

        // Verify error handling
        expect(console.log).toHaveBeenCalledWith(
            'Image failed to load for Mercedes-Benz AMG GT:',
            'Failed to load image'
        );
    });

    it('handles car item press correctly', () => {
        const { getAllByTestId } = render(
            <CarListScreen navigation={mockNavigation} route={mockRoute} />
        );

        // Get all car items
        const carItems = getAllByTestId('car-item');

        // Simulate press on first car
        fireEvent.press(carItems[0]);

        // In the future, we can add navigation assertions here
        // expect(mockNavigation.navigate).toHaveBeenCalledWith('CarDetails', { carId: '1' });
    });

    it('renders all cars from the sample data', () => {
        const { getAllByTestId } = render(
            <CarListScreen navigation={mockNavigation} route={mockRoute} />
        );

        const carItems = getAllByTestId('car-item');
        const carNames = getAllByTestId('car-name');
        const carPrices = getAllByTestId('car-price');
        const carImages = getAllByTestId('car-image');

        // Check if all components are rendered for each car
        expect(carItems).toHaveLength(6);
        expect(carNames).toHaveLength(6);
        expect(carPrices).toHaveLength(6);
        expect(carImages).toHaveLength(6);

        // Verify each car's data
        const expectedCars = [
            {
                name: 'Mercedes-Benz AMG GT',
                price: '199',
                image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80'
            },
            {
                name: 'BMW M4 Competition',
                price: '159',
                image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=800&q=80'
            },
            {
                name: 'Porsche 911 GT3',
                price: '249',
                image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80'
            },
            {
                name: 'Audi RS e-tron GT',
                price: '179',
                image: 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=800&q=80'
            },
            {
                name: 'Tesla Model S Plaid',
                price: '189',
                image: 'https://images.unsplash.com/photo-1617788138017-80ad40712ee0?auto=format&fit=crop&w=800&q=80'
            },
            {
                name: 'Lamborghini Huracán',
                price: '299',
                image: 'https://images.unsplash.com/photo-1566473965997-3de9c817e938?auto=format&fit=crop&w=800&q=80'
            }
        ];

        carNames.forEach((nameElement: any, index: number) => {
            expect(nameElement.props.children).toBe(expectedCars[index].name);
            expect(carPrices[index].props.children).toBe(`$${expectedCars[index].price}/day`);
            expect(carImages[index].props.source.uri).toBe(expectedCars[index].image);
        });
    });
});
