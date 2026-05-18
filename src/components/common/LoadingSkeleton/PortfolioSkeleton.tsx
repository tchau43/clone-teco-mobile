import React from 'react';
import { StyleSheet, View } from 'react-native';

import LoadingSkeleton from '.';

export const PortfolioOverviewSkeleton: React.FC = () => (
  <View style={styles.container}>
    <View style={styles.header}>
      <LoadingSkeleton width={200} height={32} />
    </View>

    <View style={styles.totalValue}>
      <LoadingSkeleton width={180} height={40} style={styles.value} />
      <LoadingSkeleton width={120} height={20} />
    </View>

    <View style={styles.chart}>
      <LoadingSkeleton width="100%" height={200} />
    </View>

    <View style={styles.allocation}>
      <LoadingSkeleton width={150} height={24} style={styles.sectionTitle} />
      <View style={styles.allocationItems}>
        <LoadingSkeleton width="100%" height={40} />
        <LoadingSkeleton width="100%" height={40} />
        <LoadingSkeleton width="100%" height={40} />
      </View>
    </View>
  </View>
);

export const AssetListItemSkeleton: React.FC = () => (
  <View style={styles.listItem}>
    <LoadingSkeleton width={40} height={40} style={styles.icon} />
    <View style={styles.content}>
      <LoadingSkeleton width={100} height={18} style={styles.name} />
      <LoadingSkeleton width={80} height={14} />
    </View>
    <View style={styles.values}>
      <LoadingSkeleton width={80} height={18} style={styles.amount} />
      <LoadingSkeleton width={60} height={14} />
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  header: {
    marginBottom: 20,
  },
  totalValue: {
    marginBottom: 24,
  },
  value: {
    marginBottom: 8,
  },
  chart: {
    marginBottom: 24,
  },
  allocation: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginBottom: 12,
  },
  allocationItems: {
    gap: 8,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    marginBottom: 8,
  },
  icon: {
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  name: {
    marginBottom: 4,
  },
  values: {
    alignItems: 'flex-end',
  },
  amount: {
    marginBottom: 4,
  },
});
