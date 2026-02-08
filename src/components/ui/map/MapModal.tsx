import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect } from "react";

// Fix Leaflet marker icon issue in React
import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapModalProps {
    isOpen: boolean;
    onClose: () => void;
    lat: number;
    lng: number;
    locationName: string;
}

// Component to fly to new coordinates when they change
const MapUpdater = ({ lat, lng }: { lat: number; lng: number }) => {
    const map = useMap();
    useEffect(() => {
        map.flyTo([lat, lng], 13);
    }, [lat, lng, map]);
    return null;
};

const MapModal = ({ isOpen, onClose, lat, lng, locationName }: MapModalProps) => {
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-3xl h-[80vh] flex flex-col p-0 overflow-hidden bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
                <DialogHeader className="p-4 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white z-10 shadow-md">
                    <DialogTitle className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        Live Monitoring Station: {locationName}
                    </DialogTitle>
                </DialogHeader>

                <div className="flex-1 relative">
                    <MapContainer
                        center={[lat, lng]}
                        zoom={13}
                        className="w-full h-full"
                        scrollWheelZoom={true}
                    >
                        <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />
                        <Marker position={[lat, lng]}>
                            <Popup>
                                <div className="text-slate-900 font-semibold">
                                    {locationName}<br />
                                    Water Quality Status: Good
                                </div>
                            </Popup>
                        </Marker>
                        <MapUpdater lat={lat} lng={lng} />
                    </MapContainer>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default MapModal;
