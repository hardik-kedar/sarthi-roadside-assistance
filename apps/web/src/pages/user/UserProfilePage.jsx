import { useEffect, useState } from "react";

import apiClient from "../../services/api-client";

import BottomNav from "../../components/ui/BottomNav";
import PageHeader from "../../components/ui/PageHeader";
import Button from "../../components/ui/Button";
import Input from "../../components/ui/Input";
import Textarea from "../../components/ui/Textarea";
import Loader from "../../components/ui/Loader";
import Card from "../../components/ui/Card";

export default function UserProfilePage() {
  const [profile, setProfile] = useState({
    name: "",
    phone: "",
    vehicleType: "",
    vehicleNumber: "",
    emergencyContacts: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await apiClient.get(
          "/users/me"
        );

        const user =
          response.data?.user ||
          response.data?.data ||
          response.data;

        setProfile({
          name:
            user?.name ||
            user?.fullName ||
            "",
          phone:
            user?.phone || "",
          vehicleType:
            user?.vehicleType ||
            "",
          vehicleNumber:
            user?.vehicleNumber ||
            "",
          emergencyContacts:
            user?.emergencyContacts?.join(
              ", "
            ) || "",
        });
      } catch (error) {
        console.error(
          "Failed to fetch profile:",
          error
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } =
      e.target;

    setProfile((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    try {
      setSaving(true);

      await apiClient.patch(
        "/users/me",
        {
          ...profile,
          emergencyContacts:
            profile.emergencyContacts
              .split(",")
              .map((contact) =>
                contact.trim()
              )
              .filter(Boolean),
        }
      );

      alert(
        "Profile updated successfully."
      );
    } catch (error) {
      console.error(
        "Profile update failed:",
        error
      );

      alert(
        "Failed to update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <Loader text="Loading profile..." />
    );
  }

  return (
    <div className="min-h-screen bg-sarthi-900 px-4 py-6 pb-24 text-sarthi-200">
      
      {/* Header */}
      <PageHeader
        title="My Profile"
        subtitle="Manage your identity, vehicle details, and emergency contacts."
      />

      <Card className="mt-8">
        <div className="space-y-4">
          
          <Input
            type="text"
            name="name"
            placeholder="Full Name"
            value={profile.name}
            onChange={handleChange}
          />

          <Input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={profile.phone}
            disabled
          />

          <Input
            type="text"
            name="vehicleType"
            placeholder="Vehicle Type (Bike, Car, SUV)"
            value={profile.vehicleType}
            onChange={handleChange}
          />

          <Input
            type="text"
            name="vehicleNumber"
            placeholder="Vehicle Number"
            value={profile.vehicleNumber}
            onChange={handleChange}
          />

          <Textarea
            name="emergencyContacts"
            placeholder="Emergency Contacts (comma separated)"
            value={
              profile.emergencyContacts
            }
            onChange={handleChange}
            rows={4}
          />
        </div>
      </Card>

      {/* Save */}
      <Button
        variant="primary"
        fullWidth
        className="mt-8"
        disabled={saving}
        onClick={handleSave}
      >
        {saving
          ? "Saving..."
          : "Save Profile"}
      </Button>

      {/* Safety Note */}
      <p className="mt-4 text-center text-sm text-sarthi-400">
        Keeping emergency contacts updated
        improves SOS response readiness.
      </p>

      <BottomNav />
    </div>
  );
}