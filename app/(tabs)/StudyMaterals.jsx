import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Boxes from "../../components/Boxes/Boxes";
import { useNavigation } from "@react-navigation/native";

const StudyMaterals = () => {
  const navigation = useNavigation();
  const subjects = [
    {
      id: 1,
      name: "English",
      img: require("../../assets/depositphotos_247872612-stock-illustration-no-image-available-icon-vector.jpg"),
    },
    {
      id: 2,
      name: "Maths",
      img: require("../../assets/depositphotos_247872612-stock-illustration-no-image-available-icon-vector.jpg"),
    },
    {
      id: 3,
      name: "Science",
      img: require("../../assets/depositphotos_247872612-stock-illustration-no-image-available-icon-vector.jpg"),
    },
    {
      id: 4,
      name: "Commerce",
      img: require("../../assets/depositphotos_247872612-stock-illustration-no-image-available-icon-vector.jpg"),
    },
    {
      id: 5,
      name: "Physical Eduction",
      img: require("../../assets/depositphotos_247872612-stock-illustration-no-image-available-icon-vector.jpg"),
    },
    {
      id: 6,
      name: "Computer",
      img: require("../../assets/depositphotos_247872612-stock-illustration-no-image-available-icon-vector.jpg"),
    },
  ];

  const subjectsNotes = [
    {
      id: 1,
      name: "English \n Notes",
      img: require("../../assets/depositphotos_247872612-stock-illustration-no-image-available-icon-vector.jpg"),
    },
    {
      id: 2,
      name: "Maths \n Notes",
      img: require("../../assets/depositphotos_247872612-stock-illustration-no-image-available-icon-vector.jpg"),
    },
    {
      id: 3,
      name: "Science \n Notes",
      img: require("../../assets/depositphotos_247872612-stock-illustration-no-image-available-icon-vector.jpg"),
    },
    {
      id: 4,
      name: "Commerce \n Notes",
      img: require("../../assets/depositphotos_247872612-stock-illustration-no-image-available-icon-vector.jpg"),
    },
    {
      id: 5,
      name: "Physical Eduction \n Notes",
      img: require("../../assets/depositphotos_247872612-stock-illustration-no-image-available-icon-vector.jpg"),
    },
    {
      id: 6,
      name: "Computer \n Notes",
      img: require("../../assets/depositphotos_247872612-stock-illustration-no-image-available-icon-vector.jpg"),
    },
  ];

  const subjectQuizes = [
    {
      id: 1,
      name: "English \n Quizes",
      img: require("../../assets/depositphotos_247872612-stock-illustration-no-image-available-icon-vector.jpg"),
    },
    {
      id: 2,
      name: "Maths \n Quizes",
      img: require("../../assets/depositphotos_247872612-stock-illustration-no-image-available-icon-vector.jpg"),
    },
    {
      id: 3,
      name: "Science \n Quizes",
      img: require("../../assets/depositphotos_247872612-stock-illustration-no-image-available-icon-vector.jpg"),
    },
    {
      id: 4,
      name: "Commerce \n Quizes",
      img: require("../../assets/depositphotos_247872612-stock-illustration-no-image-available-icon-vector.jpg"),
    },
    {
      id: 5,
      name: "Physical Eduction \n Quizes",
      img: require("../../assets/depositphotos_247872612-stock-illustration-no-image-available-icon-vector.jpg"),
    },
    {
      id: 6,
      name: "Computer \n Quizes",
      img: require("../../assets/depositphotos_247872612-stock-illustration-no-image-available-icon-vector.jpg"),
    },
  ];

  const handlePage = (items) => {
    navigation.navigate("Details", { items: items });
  };

  return (
    <ScrollView>
      <SafeAreaView className="p-5 bg-[#FFF9F9] h-full">
        <View className="mb-10">
          <Text className="text-4xl  font-bold">StudyMaterals</Text>
        </View>
        <View className="flex items-center">
          <View>
            <Text className="mb-3 ml-3 font-bold text-[15px]">
              NCERT Books & Solutions
            </Text>
            <View className="flex-row flex-wrap mt-5 justify-center">
              {subjects.map((subject) => (
                <TouchableOpacity
                  onPress={() => {
                    handlePage(subject);
                  }}
                  key={subject.id}
                >
                  <Boxes name={subject.name} img={subject.img} />
                </TouchableOpacity>
              ))}
            </View>
          </View>
          <View className="mt-10">
            <Text className="text-[15px] font-bold mb-3 ml-3">Short Notes</Text>
            <View className="flex-row flex-wrap mt-5 justify-center">
              {subjectsNotes.map((subject) => (
                <TouchableOpacity
                  onPress={() => {
                    handlePage(subject);
                  }}
                  key={subject.id}
                >
                  <Boxes
                    key={subject.id}
                    name={subject.name}
                    img={subject.img}
                  />
                </TouchableOpacity>
              ))}
            </View>
          </View>
          <View className="mt-10">
            <Text className="text-[15px] font-bold mb-3 ml-3">Quizes</Text>
            <View className="flex-row flex-wrap mt-5 justify-center">
              {subjectQuizes.map((subject) => (
                <TouchableOpacity onPress={()=>{handlePage(subject)}} key={subject.id}>
                <Boxes key={subject.id} name={subject.name} img={subject.img} />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </SafeAreaView>
    </ScrollView>
  );
};

export default StudyMaterals;
