export function calculateDeliveryFee(restaurantId: string, locationId: string): number {
    if (!restaurantId || !locationId) return 0;

    // Special Rules for Delicias
    if (restaurantId === 'delicias') {
        const fees: Record<string, number> = {
            'girls_hostel': 500, 'football': 500, 'basketball': 500,
            'volta': 700, 'niger': 700, 'love_garden': 700, 'limpopo': 700, 'library': 700, 'clinic': 700,
            'congo': 850, 'car_park': 850,
            'ubangi': 1000, 'student_center': 1000, 'nile_house': 1000,
            'boys_hostel': 1200
        };
        return fees[locationId] || 700; // Default fallback
    }

    // Special Rules for Smoked
    if (restaurantId === 'smoked') {
        const fees: Record<string, number> = {
            'boys_hostel': 500,
            'nile_house': 700,
            'student_center': 850, 'ubangi': 850, 'clinic': 850, 'car_park': 850,
            'love_garden': 1000, 'niger': 1000, 'congo': 1000,
            'volta': 1200, 'limpopo': 1200, 'library': 1200,
            'football': 1500, 'basketball': 1500, 'girls_hostel': 1500
        };
        return fees[locationId] || 1000;
    }

    // General Rules (Others)
    const generalFees: Record<string, number> = {
        'nile_house': 500, 'student_center': 500, 'clinic': 500, 'ubangi': 500,
        'congo': 700, 'limpopo': 700, 'niger': 700,
        'volta': 850,
        'love_garden': 1000, 'car_park': 1000, 'library': 1000,
        'boys_hostel': 1200, 'girls_hostel': 1200,
        'football': 1500, 'basketball': 1500
    };
    return generalFees[locationId] || 700;
}
