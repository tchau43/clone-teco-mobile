import { msg } from '@lingui/macro';
import { useLingui } from '@lingui/react';
import { Tabs } from 'expo-router';
import React from 'react';

import AcademyIcon from '@/assets/icons/tabs/Academy';
import AcademyFilledIcon from '@/assets/icons/tabs/AcademyFilledIcon';
import HomeIcon from '@/assets/icons/tabs/HomeIcon';
import InvestFilledIcon from '@/assets/icons/tabs/InvestFilledIcon';
import InvestIcon from '@/assets/icons/tabs/InvestIcon';
import PortfolioFilledIcon from '@/assets/icons/tabs/PortfolioFilledIcon';
import PortfolioIcon from '@/assets/icons/tabs/PortfolioIcon';
import BottomTab from '@/components/layout/BottomTab';

export default function TabLayout() {
  const { _ } = useLingui();

  return (
    <Tabs
      tabBar={props => <BottomTab {...props} />}
      screenOptions={{
        headerShown: false,
        animation: 'fade',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: _(msg`Home`),
          tabBarIcon: ({ color, size, focused }) =>
            focused ? (
              <HomeIcon size={size} color={color} />
            ) : (
              <HomeIcon size={size} color={color} />
            ),
        }}
      />
      <Tabs.Screen
        name="invest"
        options={{
          title: _(msg`Invest`),
          tabBarIcon: ({ color, size, focused }) =>
            focused ? (
              <InvestFilledIcon size={size} color={color} />
            ) : (
              <InvestIcon size={size} color={color} />
            ),
        }}
      />
      <Tabs.Screen
        name="portfolio"
        options={{
          title: _(msg`Portfolio`),
          tabBarIcon: ({ color, size, focused }) =>
            focused ? (
              <PortfolioFilledIcon size={size} color={color} />
            ) : (
              <PortfolioIcon size={size} color={color} />
            ),
        }}
      />
      <Tabs.Screen
        name="academy"
        options={{
          title: _(msg`Academy`),
          tabBarIcon: ({ color, size, focused }) =>
            focused ? (
              <AcademyFilledIcon size={size} color={color} />
            ) : (
              <AcademyIcon size={size} color={color} />
            ),
        }}
      />
    </Tabs>
  );
}
