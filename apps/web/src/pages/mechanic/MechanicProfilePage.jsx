import { useEffect, useState } from "react";

import apiClient from "../../services/api-client";

import PageHeader from "../../components/ui/PageHeader";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import Badge from "../../components/ui/Badge";
import Loader from "../../components/ui/Loader";
import MechanicBottomNav from "../../components/ui/MechanicBottomNav";

export default function MechanicProfilePage() {
  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  const [profile, setProfile] =
    useState({
      fullName: "",
      phone: "",
      shopName: "",
      skills: "",
      serviceRadiusKm: "",
      availability: false,
      verificationStatus:
        "pending",
    });

  useEffect(() => {
    const fetchProfile =
      async () => {
        try {
          const response =
            await apiClient.get(
              "/mechanics/me"
            );

          const mechanic =
            response.data?.mechanic ||
            response.data?.data ||
            response.data;

          setProfile({
            fullName:
              mechanic?.fullName ||
              "",
            phone:
              mechanic?.phone ||
              "",
            shopName:
              mechanic?.shopName ||
              "",
            skills:
              mechanic?.skills?.join(
                ", "
              ) || "",
            serviceRadiusKm:
              mechanic?.serviceRadiusKm ||
              "",
            availability:
              mechanic?.availability ||
              false,
            verificationStatus:
              mechanic?.verificationStatus ||
              "pending",
          });
        } catch (error) {
          console.error(
            "Failed to fetch mechanic profile:",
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
        "/mechanics/me",
        {
          ...profile,
          skills:
            profile.skills
              .split(",")
              .map((skill) =>
                skill.trim()
              )
              .filter(Boolean),
        }
      );

      alert(
        "Profile updated successfully."
      );
    } catch (error) {
      console.error(
        "Failed to update mechanic profile:",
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
      <Loader text="Loading mechanic profile..." />
    );
  }

  return (
    <div className="min-h-screen bg-sarthi-900 px-4 py-6 pb-24 text-sarthi-200">
      
      <PageHeader
        title="Mechanic Profile"
        subtitle="Manage identity, shop, skills, and service settings."
      />

      <Card className="mt-8">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-semibold">
            Verification Status
          </h3>

          <Badge
            variant={
              profile.verificationStatus ===
              "verified"
                ? "success"
                : "warning"
            }
          >
            {
              profile.verificationStatus
            }
          </Badge>
        </div>

        <div className="mt-6 space-y-4">
          
          <Input
            name="fullName"
            placeholder="Full Name"
            value={
              profile.fullName
            }
            onChange={
              handleChange
            }
          />

          <Input
            name="phone"
            placeholder="Phone"
            value={
              profile.phone
            }
            disabled
          />

          <Input
            name="shopName"
            placeholder="Shop Name"
            value={
              profile.shopName
            }
            onChange={
              handleChange
            }
          />

          <Input
            name="skills"
            placeholder="Skills (Bike Repair, Tire Change, Battery, etc.)"
            value={
              profile.skills
            }
            onChange={
              handleChange
            }
          />

          <Input
            name="serviceRadiusKm"
            placeholder="Service Radius (KM)"
            value={
              profile.serviceRadiusKm
            }
            onChange={
              handleChange
            }
          />
        </div>
      </Card>

      <Button
        fullWidth
        className="mt-8"
        disabled={saving}
        onClick={handleSave}
      >
        {saving
          ? "Saving..."
          : "Save Profile"}
      </Button>

      <MechanicBottomNav />
    </div>
  );
}