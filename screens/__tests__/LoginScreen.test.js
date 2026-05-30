import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import LoginScreen from '../LoginScreen';
import { Alert } from 'react-native';

// Mock Alert.alert
jest.spyOn(Alert, 'alert').mockImplementation(() => {});

describe('LoginScreen', () => {
    it('renders correctly', () => {
        const { getByPlaceholderText, getByText } = render(<LoginScreen />);
        
        expect(getByPlaceholderText('Username')).toBeTruthy();
        expect(getByPlaceholderText('Password')).toBeTruthy();
        expect(getByText('Login')).toBeTruthy();
    });

    it('shows alert if username or password is missing', () => {
        const { getByText } = render(<LoginScreen />);
        const loginButton = getByText('Login');

        fireEvent.press(loginButton);

        expect(Alert.alert).toHaveBeenCalledWith('All fields required');
    });
});
