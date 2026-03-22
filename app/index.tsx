import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const metals = ["gold", "silver", "platinum", "palladium"];
const API_KEY = "YOUR_API_KEY";

export default function Home() {
  const [data, setData] = useState<any>({});
  const [loading, setLoading] = useState<any>({});
  const [error, setError] = useState<any>({});
  const [refreshing, setRefreshing] = useState(false);
  const [dark, setDark] = useState(false);

  const fetchMetal = async (metal: string) => {
    setLoading((p: any) => ({ ...p, [metal]: true }));

    const symbolMap: any = {
      gold: "XAU",
      silver: "XAG",
      platinum: "XPT",
      palladium: "XPD",
    };

    try {
      const res = await fetch(
        `https://www.goldapi.io/api/${symbolMap[metal]}/INR`,
        {
          headers: {
            "x-access-token": API_KEY,
            "Content-Type": "application/json",
          },
        },
      );

      const result = await res.json();

      setData((p: any) => ({
        ...p,
        [metal]: {
          name: metal,
          price: result.price || 0,
          open: result.open_price || 0,
          close: result.prev_close_price || 0,
          time: new Date().toLocaleTimeString(),
        },
      }));

      setError((p: any) => ({ ...p, [metal]: false }));
    } catch {
      setError((p: any) => ({ ...p, [metal]: true }));
    }

    setLoading((p: any) => ({ ...p, [metal]: false }));
  };

  useEffect(() => {
    metals.forEach(fetchMetal);

    const interval = setInterval(() => {
      metals.forEach(fetchMetal);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all(metals.map(fetchMetal));
    setRefreshing(false);
  };

  return (
    <ScrollView
      style={{
        padding: 15,
        backgroundColor: dark ? "#121212" : "#fff",
      }}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* DARK MODE */}
      <View style={{ marginBottom: 10 }}>
        <Text style={{ color: dark ? "#fff" : "#000" }}>Dark Mode</Text>
        <Switch value={dark} onValueChange={setDark} />
      </View>

      {metals.map((metal) => (
        <TouchableOpacity
          key={metal}
          onPress={() =>
            router.push({
              pathname: "/details",
              params: data[metal],
            })
          }
          style={{
            padding: 20,
            marginVertical: 10,
            borderRadius: 15,
            backgroundColor:
              metal === "gold"
                ? "#FFD700"
                : metal === "silver"
                  ? "#C0C0C0"
                  : metal === "platinum"
                    ? "#E5E4E2"
                    : "#CED2D2",
            shadowColor: "#000",
            shadowOpacity: 0.2,
            shadowRadius: 5,
            elevation: 5,
          }}
        >
          <Text style={{ fontSize: 18, fontWeight: "bold" }}>
            {metal.toUpperCase()}
          </Text>

          {loading[metal] ? (
            <ActivityIndicator />
          ) : error[metal] ? (
            <Text style={{ color: "red" }}>Failed to load</Text>
          ) : (
            <>
              <Text>Price: ₹{data[metal]?.price}</Text>
              <Text>Updated: {data[metal]?.time}</Text>
            </>
          )}
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}
