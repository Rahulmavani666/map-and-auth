"use client";
import { Map } from "@vis.gl/react-google-maps";
import React from "react";

const GoogleMap = () => {
  return (
    <div className="w-full h-screen">
      <Map
        defaultZoom={5}
        defaultCenter={{ lat: 53, lng: 10 }}
        gestureHandling={"cooperative"}
        disableDefaultUI={false}
      />
    </div>
  );
};

export default GoogleMap;