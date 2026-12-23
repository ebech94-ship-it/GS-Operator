"use client";

import { FormEvent, useEffect, useState } from "react";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import {
  addDoc,
  collection,
  getDocs,
  query,
  where,
  serverTimestamp,
  doc,
  getDoc,
} from "firebase/firestore";

import { auth, db } from "@/lib/firebase";

type Vehicle = {
  id: string;
  name: string;
  image: string;
  plateNumber?: string;
  vehicleType?: string;
  capacity: number;
  active?: boolean;
  seatLayout?: {
  id: string;
  row: number;
  position: "left" | "right" | "rear";
  column: number;
}[];
};
type Trip = {
  id: string;
  operatorId: string;
  vehicleId: string;
  vehicleName?: string;
  vehicleImage?: string;
  vehicleType?: string;
  plateNumber?: string;
  vehicleCapacity?: number;
  operatorName?: string;
  tripImage?: string;
  from: string;
  to: string;
  departure: string;
  arrival: string;
  duration: string;
  price: number;
  date: string;
  occupiedSeats: string[];
};
type Location = {
  id: string;
  name: string;
  country: string;
  countryCode: string;
  region?: string;
  active?: boolean;
};
async function uploadTripImage(file: File): Promise<string> {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

  if (!cloudName || !uploadPreset) {
    throw new Error("Cloudinary configuration is missing.");
  }

  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    throw new Error("Choose a JPG, PNG, or WebP image.");
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Trip image must be smaller than 5MB.");
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", uploadPreset);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    { method: "POST", body: formData }
  );

  const result = await response.json();

  if (!response.ok || !result.secure_url) {
    throw new Error(result.error?.message || "Trip image upload failed.");
  }

  return result.secure_url as string;
}

function LocationModal({
  visible,
  title,
  french,
  selected,
  locations,
  onClose,
  onSelect,
}: {
  visible: boolean;
  title: string;
  french: string;
  selected: string;
  locations: Location[];
  onClose: () => void;
  onSelect: (city: string) => void;
}) {
 const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();

  const filteredLocations = locations.filter((location) => {
    if (!query) return true;

    return (
      location.name.toLowerCase().includes(query) ||
      (location.region ?? "").toLowerCase().includes(query) ||
      location.country.toLowerCase().includes(query)
    );
  });

 

  if (!visible) return null;

  return (
    <div
     
className="fixed inset-0 z-[100] flex items-end justify-center bg-[rgba(5,18,35,0.48)] sm:items-center sm:p-4"

      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="flex max-h-[85dvh] w-full flex-col overflow-hidden rounded-t-[30px] bg-[#F5F7FA] px-5 pb-[max(20px,env(safe-area-inset-bottom))] pt-3 shadow-2xl sm:max-w-lg"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mx-auto mb-4 h-1 w-10 shrink-0 rounded-full bg-[#CBD3DD]" />

        <div className="mb-4 flex shrink-0 items-center justify-between">
          <div>
            <h2 className="text-2xl font-black text-[#0B1F3A]">
              {title}
            </h2>
            <p className="mt-1 text-[10px] text-[#7B899A]">
              {french}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close location picker"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E7ECF2] text-[#526274] hover:bg-[#DDE4EC]"
          >
            <span className="text-2xl leading-none">×</span>
          </button>
        </div>

        <p className="mb-3 shrink-0 text-[13px] font-bold text-[#62748A]">
          Choose a city
        </p>

        <input
          autoFocus
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search city..."
          className="mb-3 h-12 w-full shrink-0 rounded-[14px] border border-[#EDF0F4] bg-white px-4 text-sm text-[#172B4D] outline-none focus:border-[#1976D2] focus:ring-2 focus:ring-blue-100"
        />

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1">
          {filteredLocations.map((location) => {
            const isSelected = selected === location.name;

            return (
              <button
                key={location.id}
                type="button"
                onClick={() => {
                  onSelect(location.name);
                  setSearch("");
                }}
                className={`mb-2 flex min-h-[62px] w-full items-center rounded-[17px] border px-3 text-left transition ${
                  isSelected
                    ? "border-[#1976D2] bg-[#E8F1FB]"
                    : "border-[#EDF0F4] bg-white hover:border-[#1976D2]"
                }`}
              >
                <div className="mr-3 flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[13px] bg-[#F0F4F8]">
                  <span>📍</span>
                </div>

                <div className="min-w-0 flex-1">
                  <p
                    className={`text-sm font-bold ${
                      isSelected ? "text-[#1976D2]" : "text-[#172B4D]"
                    }`}
                  >
                    {location.name}
                  </p>

                  <p className="mt-0.5 text-[10px] text-[#7B899A]">
                    {[location.region, location.country]
                      .filter(Boolean)
                      .join(" • ")}
                  </p>
                </div>

                {isSelected && (
                  <span className="ml-3 text-xl font-black text-[#1976D2]">
                    ✓
                  </span>
                )}
              </button>
            );
          })}

          {filteredLocations.length === 0 && (
            <p className="py-6 text-center text-xs text-[#8A96A6]">
              No matching city found.
            </p>
          )}
        </div>

        <p className="mt-3 shrink-0 text-center text-[10px] text-[#8A96A6]">
          More GodSpeed destinations coming soon.
        </p>
      </div>
    </div>
  );
}



export default function TripsPage() {
const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingTrips, setLoadingTrips] = useState(true);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [error, setError] = useState("");

  const [from, setFrom] = useState("Kumba");
  const [to, setTo] = useState("Yaoundé");
  const [date, setDate] = useState("");
  const [departure, setDeparture] = useState("");
  const [arrival, setArrival] = useState("");
  const [vehicleId, setVehicleId] = useState("");
  const [duration, setDuration] = useState("");
  const [price, setPrice] = useState("");
  const [tripImageFile, setTripImageFile] = useState<File | null>(null);
  const [locations, setLocations] = useState<Location[]>([]);
const [loadingLocations, setLoadingLocations] = useState(true);
const [showFrom, setShowFrom] = useState(false);
const [showTo, setShowTo] = useState(false);

  useEffect(() => {
    let active = true;
async function fetchLocations() {
  try {
    const snapshot = await getDocs(
  query(collection(db, "locations"), where("active", "==", true))
);

    if (!active) return;

   const loadedLocations = snapshot.docs.map((doc) => ({
  id: doc.id,
  ...(doc.data() as Omit<Location, "id">),
})) as Location[];

const activeLocations = loadedLocations.filter(
  (location) => location.active !== false
);

setLocations(activeLocations);

    
  } finally {
    if (active) {
      setLoadingLocations(false);
    }
  }
}

fetchLocations();
    async function fetchTrips() {
      try {
        const snapshot = await getDocs(collection(db, "trips"));

        if (!active) return;

        const loadedTrips = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Trip[];

        setTrips(loadedTrips);
      } catch {
        if (active) {
          setError("Unable to load trips.");
        }
      } finally {
        if (active) {
          setLoadingTrips(false);
        }
      }
    }

    fetchTrips();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
  const unsubscribe = onAuthStateChanged(getAuth(), async (user) => {
    if (!user) {
      setVehicles([]);
      return;
    }

    try {
      const profileSnap = await getDoc(doc(db, "users", user.uid));

      if (!profileSnap.exists()) return;

      const operatorId = profileSnap.data().operatorId;

      if (!operatorId) return;

      const snapshot = await getDocs(
        query(
          collection(db, "vehicles"),
          where("operatorId", "==", operatorId)
        )
      );

      setVehicles(
        snapshot.docs
          .map((item) => ({
            id: item.id,
            ...item.data(),
          })) as Vehicle[]
      );
    } catch (error) {
      console.error("Could not load registered vehicles:", error);
      setError("Could not load registered vehicles.");
    }
  });

  return unsubscribe;
}, []);
  async function loadTrips() {
    try {
      const snapshot = await getDocs(collection(db, "trips"));

      const loadedTrips = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Trip[];

      setTrips(loadedTrips);
    } catch {
      setError("Unable to load trips.");
    }
  }

  async function handleCreateTrip(event: FormEvent) {
    event.preventDefault();

    setError("");

    if (
      !from ||
      !to ||
      !date ||
      !departure ||
      !arrival ||
      !duration ||
      !price
    ) {
      setError("Please complete all required fields.");
      return;
    }

    setLoading(true);

    try {
   const currentUser = auth.currentUser;

if (!currentUser) {
  throw new Error("Please sign in again.");
}

const profileSnap = await getDoc(
  doc(db, "users", currentUser.uid)
);

if (!profileSnap.exists()) {
  throw new Error("Operator profile not found.");
}

const operatorId = profileSnap.data().operatorId;
const operatorSnap = await getDoc(
  doc(db, "operators", operatorId)
);

const operatorName = operatorSnap.exists()
  ? operatorSnap.data().displayName ||
    operatorSnap.data().name ||
    profileSnap.data().companyName ||
    ""
  : profileSnap.data().companyName || "";

if (!operatorName) {
  throw new Error("Operator company name could not be found.");
}

if (typeof operatorId !== "string" || !operatorId.trim()) {
  throw new Error("No operator ID is linked to your account.");
}
const vehicleSnap = await getDocs(
  query(
    collection(db, "vehicles"),
    where("operatorId", "==", operatorId)
  )
);

const availableVehicles = vehicleSnap.docs
  .map((item) => ({
    id: item.id,
    ...item.data(),
  })) as Vehicle[];

setVehicles(availableVehicles.filter((v) => v.active !== false));

const selectedVehicle = availableVehicles.find(
  (v) => v.id === vehicleId && v.active !== false
);

if (!selectedVehicle) {
  throw new Error("Please select an active registered vehicle.");
}

const tripImage = tripImageFile
  ? await uploadTripImage(tripImageFile)
  : "";

await addDoc(collection(db, "trips"), {
  operatorId,
  operatorName,

  vehicleId: selectedVehicle.id,
  vehicleName: selectedVehicle.name,
  vehicleImage: selectedVehicle.image || "",
  vehicleType: selectedVehicle.vehicleType || "",
  plateNumber: selectedVehicle.plateNumber || "",
  vehicleCapacity: selectedVehicle.capacity || 0,
  vehicleSeatLayout: selectedVehicle.seatLayout || [],

  tripImage,

  from,
  to,
  departure,
  arrival,
  duration,
  price: Number(price),
  date,
  occupiedSeats: [],
  createdAt: serverTimestamp(),
  updatedAt: serverTimestamp(),
});
      setFrom("Kumba");
      setTo("Yaoundé");
      setDate("");
      setDeparture("");
      setArrival("");
     setVehicleId("");
     setDuration("");
setPrice("");
setTripImageFile(null);
setShowForm(false);

      await loadTrips();
    } catch (error) {
  console.error("Trip creation failed:", error);
  setError(
    error instanceof Error
      ? error.message
      : "Unable to create trip."
  );
} finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F5F7FA] text-[#0B1F3A]">
      <section className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-bold tracking-wide text-[#1976D2]">
              GODSPEED MOBILITY
            </p>

            <h1 className="mt-1 text-2xl font-extrabold">
              Trips
            </h1>

            <p className="text-sm text-slate-500">
              Voyages
            </p>
          </div>

          <button
            onClick={() => {
              setError("");
              setShowForm(true);
            }}
            className="rounded-xl bg-[#1976D2] px-4 py-3 text-sm font-bold text-white shadow-md transition hover:bg-blue-700"
          >
            + New Trip
          </button>
        </div>

        {showForm && (
          <div className="mt-6 rounded-3xl bg-white p-5 shadow-lg sm:p-7">
            <div className="mb-6">
              <h2 className="text-lg font-extrabold">
                Create New Trip
              </h2>

              <p className="text-sm text-slate-500">
                Créer un nouveau voyage
              </p>
            </div>

            <form onSubmit={handleCreateTrip} className="space-y-5">
             
            <div className="grid gap-4 sm:grid-cols-2">
  <div>
    <label className="mb-2 block text-sm font-bold">
      From • Départ
    </label>

    <button
      type="button"
      onClick={() => setShowFrom(true)}
      disabled={loadingLocations}
      className="h-14 w-full rounded-2xl border border-slate-300 bg-white px-4 text-left outline-none transition hover:border-[#1976D2] disabled:opacity-60"
    >
      <span className="font-medium text-[#172B4D]">
        {loadingLocations ? "Loading locations..." : from || "Select departure"}
      </span>
    </button>
  </div>

  <div>
    <label className="mb-2 block text-sm font-bold">
      To • Destination
    </label>

    <button
      type="button"
      onClick={() => setShowTo(true)}
      disabled={loadingLocations}
      className="h-14 w-full rounded-2xl border border-slate-300 bg-white px-4 text-left outline-none transition hover:border-[#1976D2] disabled:opacity-60"
    >
      <span className="font-medium text-[#172B4D]">
        {loadingLocations ? "Loading locations..." : to || "Select destination"}
      </span>
    </button>
  </div>
</div>

              <div>
                <label className="mb-2 block text-sm font-bold">
                  Travel Date • Date du voyage
                </label>

                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="h-14 w-full rounded-2xl border border-slate-300 px-4 outline-none focus:border-[#1976D2] focus:ring-2 focus:ring-blue-100"
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-bold">
                    Departure • Départ
                  </label>

                  <input
                    type="time"
                    value={departure}
                    onChange={(e) => setDeparture(e.target.value)}
                    className="h-14 w-full rounded-2xl border border-slate-300 px-4 outline-none focus:border-[#1976D2] focus:ring-2 focus:ring-blue-100"
                    required
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-bold">
                    Arrival • Arrivée
                  </label>

                  <input
                    type="time"
                    value={arrival}
                    onChange={(e) => setArrival(e.target.value)}
                    className="h-14 w-full rounded-2xl border border-slate-300 px-4 outline-none focus:border-[#1976D2] focus:ring-2 focus:ring-blue-100"
                    required
                  />
                </div>
              </div>

                          <div>
                <label className="mb-2 block text-sm font-bold">
                  Vehicle • Véhicule
                </label>

                <select
                  value={vehicleId}
                  onChange={(e) => setVehicleId(e.target.value)}
                  required
                  className="h-14 w-full rounded-2xl border border-slate-300 bg-white px-4 outline-none focus:border-[#1976D2] focus:ring-2 focus:ring-blue-100"
                >
                  <option value="">Select registered vehicle</option>

                  {vehicles.filter((v) => v.active !== false).map((vehicle) => (
                    <option key={vehicle.id} value={vehicle.id}>
                      {vehicle.name} • {vehicle.plateNumber || "No plate"} • {vehicle.capacity} seats
                    </option>
                  ))}
                </select>
              </div>

              {/* TRIP PHOTO */}
              <div>
                <label className="mb-2 block text-sm font-bold">
                  Trip Photo • Photo du voyage (Optional)
                </label>

                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) =>
                    setTripImageFile(e.target.files?.[0] || null)
                  }
                  className="w-full rounded-2xl border border-slate-300 bg-white p-3"
                />

                <p className="mt-2 text-xs leading-relaxed text-slate-500">
  JPG, PNG or WebP. Maximum 5MB.
  <br />
  <span className="font-semibold text-[#1976D2]">
    Photo tip:
  </span>{" "}
  For the best trip card appearance, upload a landscape
  (horizontal) photo rather than a portrait (vertical) photo.
  Recommended shape: 16:9.
</p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold">
                  Duration • Durée
                </label>

                <input
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="6h 30m"
                  className="h-14 w-full rounded-2xl border border-slate-300 px-4 outline-none focus:border-[#1976D2] focus:ring-2 focus:ring-blue-100"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold">
                  Price • Tarif (FCFA)
                </label>

                <input
                  type="number"
                  min="0"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="8000"
                  className="h-14 w-full rounded-2xl border border-slate-300 px-4 outline-none focus:border-[#1976D2] focus:ring-2 focus:ring-blue-100"
                  required
                />
              </div>

              {error && (
                <div className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
                  {error}
                </div>
              )}

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  disabled={loading}
                  className="h-14 flex-1 rounded-2xl bg-[#1976D2] font-bold text-white disabled:opacity-60"
                >
                  {loading ? "Saving..." : "Save Trip • Enregistrer"}
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="h-14 rounded-2xl bg-slate-100 px-6 font-bold text-[#0B1F3A]"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="mt-8">
          <div className="mb-4">
            <h2 className="text-lg font-extrabold">
              Your Trips
            </h2>

            <p className="text-xs text-slate-500">
              Vos voyages
            </p>
          </div>

          {loadingTrips ? (
            <div className="rounded-2xl bg-white p-6 text-center text-sm text-slate-500">
              Loading trips...
            </div>
          ) : trips.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <p className="font-bold">
                No trips yet
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Create your first trip to start publishing journeys.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {trips.map((trip) => (
                <div
                  key={trip.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h3 className="font-extrabold">
                        {trip.from} → {trip.to}
                      </h3>

                      <p className="mt-2 text-sm text-slate-500">
                        {trip.date} • {trip.departure} → {trip.arrival}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                       Vehicle: {trip.vehicleName || trip.vehicleId} • Duration: {trip.duration}
                      </p>
                    </div>

                    <div className="text-left sm:text-right">
                      <p className="text-lg font-extrabold text-[#1976D2]">
                        {trip.price.toLocaleString()} FCFA
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {trip.occupiedSeats.length} seats occupied
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
      <LocationModal
  visible={showFrom}
  title="Departure"
  french="Point de départ"
  selected={from}
  locations={locations}
  onClose={() => setShowFrom(false)}
  onSelect={(city) => {
    setFrom(city);
    setShowFrom(false);
  }}
/>

<LocationModal
  visible={showTo}
  title="Destination"
  french="Destination"
  selected={to}
  locations={locations}
  onClose={() => setShowTo(false)}
  onSelect={(city) => {
    setTo(city);
    setShowTo(false);
  }}
/>
    </main>
  );
}