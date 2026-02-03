import { MD3LightTheme as DefaultTheme } from 'react-native-paper';

// Figma Colors
const COLORS = {
    primary: '#4CAF93',
    background: '#FAFAFA',
    text: '#2D2D2D',
    card: '#FFFFFF',
    border: 'rgba(0, 0, 0, 0.08)',
    input: '#F5F5F5',
};

const theme = {
    ...DefaultTheme,
    colors: {
        ...DefaultTheme.colors,
        primary: COLORS.primary,
        onPrimary: '#FFFFFF',
        secondary: COLORS.input, // Using input background as secondary
        surface: COLORS.card,
        background: COLORS.background,
        text: COLORS.text,
        outline: COLORS.border,
        elevation: {
            level1: "#ffffff",
        }
    },
    roundness: 16, // --radius: 1rem (16px)
};

export default theme;
