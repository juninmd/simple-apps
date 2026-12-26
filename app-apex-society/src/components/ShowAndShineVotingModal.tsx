import React, { useState } from 'react';
import { View, Text, Modal, TouchableOpacity, ScrollView } from 'react-native';
import { Trophy, X } from 'lucide-react-native';
import { theme } from '../theme';
import ShowAndShineVotingList from './ShowAndShineVotingList';
import { styles } from './ShowAndShineVotingModalStyles';
import { showAlert } from '../utils/alert';

interface ShowAndShineVotingModalProps {
    visible: boolean;
    onClose: () => void;
    eventId: string;
}

const CATEGORIES = [
    { id: 'jdm', name: 'Best JDM' },
    { id: 'muscle', name: 'Best Muscle' },
    { id: 'euro', name: 'Best Euro' },
    { id: 'stance', name: 'Best Stance' },
];

const CAR_ENTRIES = [
    { id: 'c1', owner: '@driftking_99', car: 'Nissan 180SX' },
    { id: 'c2', owner: '@v8_beast', car: 'Ford Mustang GT' },
    { id: 'c3', owner: '@euro_tuner', car: 'BMW M3 E46' },
    { id: 'c4', owner: '@low_life', car: 'Subaru BRZ' },
];

export default function ShowAndShineVotingModal({
    visible,
    onClose,
    eventId,
}: ShowAndShineVotingModalProps) {
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [votes, setVotes] = useState<Record<string, string>>({});

    const handleVote = (carId: string) => {
        if (!selectedCategory) {
            showAlert('Selecione uma Categoria', 'Por favor, escolha uma categoria primeiro.');
            return;
        }

        setVotes((prev) => ({
            ...prev,
            [selectedCategory]: carId,
        }));
        showAlert(
            'Voto Registrado!',
            `Seu voto para ${CATEGORIES.find((c) => c.id === selectedCategory)?.name} foi computado.`,
        );
    };

    return (
        <Modal visible={visible} animationType="slide" transparent>
            <View style={styles.overlay}>
                <View style={styles.container}>
                    <View style={styles.header}>
                        <View style={styles.titleContainer}>
                            <Trophy color={theme.colors.primary} size={24} />
                            <Text style={styles.title}>SHOW & SHINE</Text>
                        </View>
                        <TouchableOpacity
                            accessibilityRole="button"
                            accessibilityLabel="Fechar"
                            onPress={onClose}
                        >
                            <X color={theme.colors.text} size={24} />
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.subtitle}>Vote nos melhores carros do evento!</Text>

                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        style={styles.categoriesScroll}
                    >
                        {CATEGORIES.map((cat) => (
                            <TouchableOpacity
                                accessibilityRole="button"
                                key={cat.id}
                                style={[
                                    styles.categoryButton,
                                    selectedCategory === cat.id && styles.categoryButtonActive,
                                ]}
                                onPress={() => setSelectedCategory(cat.id)}
                            >
                                <Text
                                    style={[
                                        styles.categoryText,
                                        selectedCategory === cat.id && styles.categoryTextActive,
                                    ]}
                                >
                                    {cat.name}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>

                    <ShowAndShineVotingList
                        entries={CAR_ENTRIES}
                        selectedCategory={selectedCategory}
                        votes={votes}
                        onVote={handleVote}
                    />
                </View>
            </View>
        </Modal>
    );
}
