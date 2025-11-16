import React, { useState } from "react";
import { GoogleMap, Marker, useJsApiLoader, InfoWindow } from "@react-google-maps/api";
import axios from "axios";

const GOOGLE_MAPS_API_KEY = "AIzaSyBaTRSVk5WCwEFVIPW6-kvbrGZkXvtn2zk";

export default function UserAddressMap({ form, setForm }) {
  const [addressName, setAddressName] = useState("");
  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: GOOGLE_MAPS_API_KEY,
  });

  const center = { lat: 10.762622, lng: 106.660172 };

  const fetchAddressFromLatLng = async (lat, lng) => {
    try {
      const res = await axios.get(
        `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${GOOGLE_MAPS_API_KEY}`
      );
      if (res.data.status === "OK") {
        setAddressName(res.data.results[0].formatted_address);
        setForm({ ...form, address: res.data.results[0].formatted_address });
      }
    } catch (err) {
      console.error("Lỗi lấy địa chỉ:", err);
    }
  };

  if (!isLoaded) return <p>Đang tải bản đồ...</p>;

  return (
    <GoogleMap
      mapContainerStyle={{ height: "400px", width: "100%" }}
      center={form.latitude && form.longitude ? { lat: form.latitude, lng: form.longitude } : center}
      zoom={15}
      onClick={(e) => {
        const lat = e.latLng.lat();
        const lng = e.latLng.lng();
        setForm({ ...form, latitude: lat, longitude: lng });
        fetchAddressFromLatLng(lat, lng);
      }}
    >
      {form.latitude && form.longitude && (
        <Marker position={{ lat: form.latitude, lng: form.longitude }}>
          <InfoWindow position={{ lat: form.latitude, lng: form.longitude }}>
            <div>
              <p>{addressName || "Đang lấy địa chỉ..."}</p>
              <small>
                ({form.latitude.toFixed(6)}, {form.longitude.toFixed(6)})
              </small>
            </div>
          </InfoWindow>
        </Marker>
      )}
    </GoogleMap>
  );
}
