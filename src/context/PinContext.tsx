import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface PinContextType {
  pinCode: string | null;
  setPinCode: (pin: string) => Promise<void>;
  verifyPin: (pin: string) => boolean;
  hasPin: boolean;
  clearPin: () => Promise<void>;
}

const PinContext = createContext<PinContextType | undefined>(undefined);

export const PinProvider = ({ children }: { children: React.ReactNode }) => {
  const [pinCode, setPinCodeState] = useState<string | null>(null);

  useEffect(() => {
    loadPin();
  }, []);

  const loadPin = async () => {
    try {
      const storedPin = await AsyncStorage.getItem('userPin');
      if (storedPin) {
        setPinCodeState(storedPin);
      }
    } catch (error) {
      console.error('Error loading PIN:', error);
    }
  };

  const setPinCode = async (pin: string) => {
    try {
      await AsyncStorage.setItem('userPin', pin);
      setPinCodeState(pin);
    } catch (error) {
      console.error('Error saving PIN:', error);
    }
  };

  const verifyPin = (pin: string): boolean => {
    return pinCode === pin;
  };

  const clearPin = async () => {
    try {
      await AsyncStorage.removeItem('userPin');
      setPinCodeState(null);
    } catch (error) {
      console.error('Error clearing PIN:', error);
    }
  };

  return (
    <PinContext.Provider value={{ 
      pinCode, 
      setPinCode, 
      verifyPin, 
      hasPin: !!pinCode,
      clearPin 
    }}>
      {children}
    </PinContext.Provider>
  );
};

export const usePin = () => {
  const context = useContext(PinContext);
  if (context === undefined) {
    throw new Error('usePin must be used within a PinProvider');
  }
  return context;
};