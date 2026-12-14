import { Card, ProgressBar, ScreenFrame, SectionHeading, TextBlock, palette } from '@/components/diet-ui';
import { StyleSheet, Text, View } from 'react-native';

const weekdays = [
  { day: 'Seg', date: '16' },
  { day: 'Ter', date: '17', active: true },
  { day: 'Qua', date: '18' },
  { day: 'Qui', date: '19' },
  { day: 'Sex', date: '20' },
];

const meals = [
  { name: 'Pequeno-almoço', time: '9:00' },
  { name: 'Lanche', time: '11:00' },
  { name: 'Almoço', time: '13:00' },
  { name: 'Lanche', time: '16:00' },
  { name: 'Jantar', time: '19:00' },
];

export default function HomeScreen() {
  return (
    <ScreenFrame title="Principal" selectedTab="home">
      <SectionHeading>Resumo semanal</SectionHeading>
      <View style={styles.week}>
        {weekdays.map(({ day, date, active }) => (
          <View key={day} style={[styles.day, active && styles.activeDay]}>
            <Text style={styles.dayName}>{day}</Text>
            <Text style={styles.dayDate}>{date}</Text>
          </View>
        ))}
      </View>

      <Card style={styles.caloriesCard}>
        <Text style={styles.cardCaption}>Média de calorias mensais consumidas</Text>
        <View style={styles.calorieValue}>
          <TextBlock style={styles.calorieNumber}>1 640</TextBlock>
          <Text style={styles.unit}>/ 2 200 kcal</Text>
        </View>
        <ProgressBar value={0.68} />
      </Card>

      <View style={styles.goals}>
        {[
          { title: 'Proteína', value: 0.72 },
          { title: 'Magnésio', value: 0.28 },
          { title: 'Fibras', value: 0.56 },
        ].map((goal) => (
          <Card key={goal.title} style={styles.goalCard}>
            <Text style={styles.goalLabel}>Meta de {goal.title}</Text>
            <ProgressBar value={goal.value} />
          </Card>
        ))}
      </View>

      <SectionHeading style={styles.mealsHeading}>Refeições</SectionHeading>
      <View style={styles.meals}>
        {meals.map((meal) => (
          <Card key={`${meal.name}-${meal.time}`} style={styles.mealCard}>
            <Text style={styles.mealName}>{meal.name}</Text>
            <Text style={styles.mealTime}>Horário {meal.time}</Text>
            <View style={styles.registerButton}>
              <Text style={styles.registerText}>Registar</Text>
            </View>
          </Card>
        ))}
      </View>
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  week: {
    flexDirection: 'row',
    gap: 8,
    padding: 10,
    backgroundColor: palette.gold,
    borderWidth: 3,
    borderColor: palette.ink,
    borderRadius: 22,
  },
  day: {
    flex: 1,
    minHeight: 116,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 9,
    backgroundColor: palette.paper,
  },
  activeDay: {
    backgroundColor: palette.highlight,
  },
  dayName: {
    color: palette.ink,
    fontSize: 17,
  },
  dayDate: {
    color: palette.ink,
    fontSize: 25,
    fontWeight: '500',
  },
  caloriesCard: {
    marginTop: 16,
    gap: 10,
  },
  cardCaption: {
    color: palette.ink,
    fontSize: 14,
  },
  calorieValue: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
  },
  calorieNumber: {
    fontSize: 29,
    fontWeight: '500',
  },
  unit: {
    color: palette.ink,
    fontSize: 14,
  },
  goals: {
    flexDirection: 'row',
    gap: 9,
    marginTop: 12,
  },
  goalCard: {
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 12,
    gap: 8,
  },
  goalLabel: {
    color: palette.ink,
    fontSize: 12,
    textAlign: 'center',
  },
  mealsHeading: {
    marginTop: 26,
  },
  meals: {
    gap: 10,
  },
  mealCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  mealName: {
    flex: 1.2,
    color: palette.ink,
    fontSize: 14,
    fontWeight: '500',
  },
  mealTime: {
    flex: 1,
    color: palette.ink,
    fontSize: 13,
    textAlign: 'center',
  },
  registerButton: {
    minWidth: 78,
    alignItems: 'center',
    paddingVertical: 7,
    paddingHorizontal: 9,
    borderWidth: 2,
    borderColor: palette.ink,
    borderRadius: 9,
    backgroundColor: palette.teal,
  },
  registerText: {
    color: palette.paper,
    fontSize: 13,
    fontWeight: '600',
  },
});
