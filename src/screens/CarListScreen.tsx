import React, { useState } from 'react';
import {
    View,
    Text,
    FlatList,
    Image,
    StyleSheet,
    TouchableOpacity,
    Dimensions,
    ImageErrorEventData,
    NativeSyntheticEvent,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Car } from '../types/car';

type RootStackParamList = {
    Login: undefined;
    Signup: undefined;
    CarList: undefined;
};

type Props = NativeStackScreenProps<RootStackParamList, 'CarList'>;

const SAMPLE_CARS: Car[] = [
    {
        id: '1',
        name: 'Mercedes-Benz AMG GT',
        price: 199,
        image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: '2',
        name: 'BMW M4 Competition',
        price: 159,
        image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: '3',
        name: 'Porsche 911 GT3',
        price: 249,
        image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: '4',
        name: 'Audi RS e-tron GT',
        price: 179,
        image: 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: '5',
        name: 'Tesla Model S Plaid',
        price: 189,
        image: 'https://images.unsplash.com/photo-1617788138017-80ad40712ee0?auto=format&fit=crop&w=800&q=80',
    },
    {
        id: '6',
        name: 'Lamborghini Huracán',
        price: 299,
        image: 'https://images.unsplash.com/photo-1566473965997-3de9c817e938?auto=format&fit=crop&w=800&q=80',
    }
];

import React from 'react';
import {
    View,
    Text,
    FlatList,
    Image,
    StyleSheet,
    TouchableOpacity,
    Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Car } from '../types/car';

export const CarListScreen: React.FC = () => {
    const navigation = useNavigation();
    const renderCarItem = ({ item }: { item: Car }) => (
        <TouchableOpacity
            style={styles.carCard}
            testID="car-item"
        >
            <Image
                source={{ uri: item.image }}
                style={styles.carImage}
                resizeMode="cover"
                defaultSource={require('../../assets/car-placeholder.png')}
                onError={(error) => console.log(`Image failed to load for ${item.name}:`, error.nativeEvent.error)}
                testID="car-image"
            />
            <View style={styles.carInfo}>
                <Text style={styles.carName} testID="car-name">{item.name}</Text>
                <Text style={styles.carPrice} testID="car-price">${item.price}/day</Text>
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Available Cars</Text>
            <FlatList
                data={SAMPLE_CARS}
                renderItem={renderCarItem}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.listContainer}
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
};

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        paddingTop: 50,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 20,
        paddingHorizontal: 20,
    },
    listContainer: {
        padding: 20,
    },
    carCard: {
        backgroundColor: '#fff',
        borderRadius: 15,
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    carImage: {
        width: '100%',
        height: 200,
        borderTopLeftRadius: 15,
        borderTopRightRadius: 15,
        backgroundColor: '#f5f5f5',
    },
    carInfo: {
        padding: 15,
    },
    carName: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
        marginBottom: 5,
    },
    carPrice: {
        fontSize: 16,
        color: '#007AFF',
        fontWeight: '500',
    },
});
