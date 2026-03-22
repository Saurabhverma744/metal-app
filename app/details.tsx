import { useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function Details() {
  const data: any = useLocalSearchParams();

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: "bold" }}>
        {data.name?.toUpperCase()} DETAILS
      </Text>

      <Text style={{ marginTop: 10 }}>Current Price: ₹{data.price}</Text>
      <Text>Open Price: ₹{data.open}</Text>
      <Text>Close Price: ₹{data.close}</Text>
      <Text>Last Updated: {data.time}</Text>
      <Text>Date: {new Date().toLocaleDateString()}</Text>
    </View>
  );
}
