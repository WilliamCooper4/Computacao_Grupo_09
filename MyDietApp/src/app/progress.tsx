import { Card, ScreenFrame, SectionHeading, palette } from '@/components/diet-ui';
import { StyleSheet, Text, View } from 'react-native';

const dates = Array.from({ length: 35 }, (_, index) => index < 3 ? '' : `${index - 2}`);
const completedDays = new Set(['8', '9', '10', '11', '12']);

export default function ProgressScreen() {
  return (
    <ScreenFrame title="Progresso" selectedTab="progress">
      <View style={styles.streaks}>
        <Card style={styles.streakCard}>
          <Text style={styles.streakTitle}>Streak atual</Text>
          <View style={styles.streakValue}>
            <Text style={styles.streakNumber}>4</Text>
            <Text style={styles.streakUnit}>dias</Text>
          </View>
        </Card>
        <Card style={styles.streakCard}>
          <Text style={styles.streakTitle}>Streak mais longa</Text>
          <View style={styles.streakValue}>
            <Text style={styles.streakNumber}>12</Text>
            <Text style={styles.streakUnit}>dias</Text>
          </View>
        </Card>
      </View>

      <SectionHeading style={styles.calendarHeading}>Progresso atual</SectionHeading>
      <Card style={styles.calendar}>
        <View style={styles.weekdays}>
          {['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'].map((day) => (
            <Text key={day} style={styles.weekday}>{day}</Text>
          ))}
        </View>
        <View style={styles.grid}>
          {dates.map((date, index) => {
            const done = completedDays.has(date);
            return (
              <View key={index} style={[styles.dateCell, done && styles.completed, date === '9' && styles.today]}>
                <Text style={[styles.dateText, date === '9' && styles.todayText]}>{date}</Text>
              </View>
            );
          })}
        </View>
      </Card>

      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>Este mês</Text>
        <Text style={styles.summaryText}>5 dias registados · 3 metas atingidas</Text>
      </View>
    </ScreenFrame>
  );
}

const styles = StyleSheet.create({
  streaks: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 12,
  },
  streakCard: {
    flex: 1,
    minHeight: 132,
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
  },
  streakTitle: {
    color: palette.ink,
    fontSize: 15,
    fontWeight: '500',
    textAlign: 'center',
  },
  streakValue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  streakNumber: {
    minWidth: 48,
    paddingVertical: 5,
    borderWidth: 2,
    borderColor: palette.ink,
    borderRadius: 9,
    backgroundColor: palette.paper,
    color: palette.ink,
    fontSize: 27,
    textAlign: 'center',
  },
  streakUnit: {
    color: palette.ink,
    fontSize: 14,
  },
  calendarHeading: {
    marginTop: 25,
  },
  calendar: {
    gap: 6,
    padding: 10,
  },
  weekdays: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  weekday: {
    width: '14.28%',
    color: palette.ink,
    fontSize: 11,
    textAlign: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dateCell: {
    width: '14.28%',
    aspectRatio: 1.15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: palette.ink,
    backgroundColor: palette.gold,
  },
  completed: {
    backgroundColor: palette.highlight,
  },
  today: {
    backgroundColor: palette.ink,
  },
  dateText: {
    color: palette.ink,
    fontSize: 14,
  },
  todayText: {
    color: palette.paper,
  },
  summary: {
    marginTop: 16,
    padding: 15,
    borderRadius: 16,
    backgroundColor: palette.teal,
  },
  summaryTitle: {
    color: palette.paper,
    fontSize: 16,
    fontWeight: '700',
  },
  summaryText: {
    marginTop: 4,
    color: palette.paper,
    fontSize: 13,
  },
});
