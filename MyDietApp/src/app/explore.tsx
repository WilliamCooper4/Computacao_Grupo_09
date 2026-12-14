import { Card, ScreenFrame, SectionHeading, palette } from '@/components/diet-ui';
import { StyleSheet, Text, TextInput, View } from 'react-native';

const foods = [
  { name: 'Maçã', category: 'Fruta', calories: '52 kcal', icon: '🍎', detail: 'Fibra 2,4 g · Açúcares 10 g' },
  { name: 'Iogurte natural', category: 'Laticínios', calories: '61 kcal', icon: '🥛', detail: 'Proteína 3,5 g · Gordura 3,3 g' },
  { name: 'Aveia', category: 'Cereais', calories: '389 kcal', icon: '🌾', detail: 'Fibra 10,6 g · Proteína 16,9 g' },
  { name: 'Banana', category: 'Fruta', calories: '89 kcal', icon: '🍌', detail: 'Fibra 2,6 g · Potássio 358 mg' },
  { name: 'Ovo cozido', category: 'Proteína', calories: '155 kcal', icon: '🥚', detail: 'Proteína 13 g · Gordura 11 g' },
  { name: 'Amêndoas', category: 'Frutos secos', calories: '579 kcal', icon: '🥜', detail: 'Fibra 12,5 g · Proteína 21 g' },
];

export default function FoodListScreen() {
  return (
    <ScreenFrame title="Lista de alimentos" selectedTab="log">
      <TextInput
        accessibilityLabel="Pesquisar alimentos"
        placeholder="Pesquisar alimentos"
        placeholderTextColor={palette.muted}
        style={styles.search}
      />
      <View style={styles.filters}>
        {['Todos', 'Fruta', 'Cereais', 'Proteína'].map((filter, index) => (
          <View key={filter} style={[styles.filter, index === 0 && styles.selectedFilter]}>
            <Text style={[styles.filterText, index === 0 && styles.selectedFilterText]}>{filter}</Text>
          </View>
        ))}
      </View>

      <SectionHeading>Alimentos populares</SectionHeading>
      <View style={styles.list}>
        {foods.map((food) => (
          <Card key={food.name} style={styles.foodCard}>
            <View style={styles.foodIcon}>
              <Text style={styles.emoji}>{food.icon}</Text>
            </View>
            <View style={styles.foodDetails}>
              <View style={styles.foodTitleRow}>
                <Text style={styles.foodName}>{food.name}</Text>
                <Text style={styles.calories}>{food.calories}</Text>
              </View>
              <Text style={styles.category}>{food.category} · por 100 g</Text>
              <Text style={styles.nutrition}>{food.detail}</Text>
            </View>
          </Card>
        ))}
      </View>
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  search: {
    backgroundColor: palette.paper,
    borderWidth: 2,
    borderColor: palette.ink,
    borderRadius: 15,
    paddingHorizontal: 16,
    paddingVertical: 13,
    color: palette.ink,
    fontSize: 15,
    marginBottom: 12,
  },
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 24,
  },
  filter: {
    borderWidth: 2,
    borderColor: palette.ink,
    borderRadius: 18,
    backgroundColor: palette.paper,
    paddingHorizontal: 13,
    paddingVertical: 7,
  },
  selectedFilter: {
    backgroundColor: palette.teal,
  },
  filterText: {
    color: palette.ink,
    fontSize: 13,
  },
  selectedFilterText: {
    color: palette.paper,
    fontWeight: '600',
  },
  list: {
    gap: 12,
  },
  foodCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    padding: 13,
  },
  foodIcon: {
    width: 68,
    height: 74,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    borderWidth: 2,
    borderColor: palette.ink,
    backgroundColor: palette.paper,
  },
  emoji: {
    fontSize: 35,
  },
  foodDetails: {
    flex: 1,
    gap: 4,
  },
  foodTitleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 5,
  },
  foodName: {
    flex: 1,
    color: palette.ink,
    fontSize: 17,
    fontWeight: '600',
  },
  calories: {
    color: palette.ink,
    fontSize: 12,
    fontWeight: '600',
  },
  category: {
    color: palette.ink,
    fontSize: 12,
  },
  nutrition: {
    color: palette.muted,
    fontSize: 11,
  },
});
