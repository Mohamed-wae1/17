
import "./OsSetup.css";

const systems = [
  { id: 1, name: "Debian", icon: "" },
  { id: 2, name: "Ubuntu", icon: "/os/ubuntu.png" },
  { id: 3, name: "CentOS", icon: "/os/centos.png" },
  { id: 4, name: "Red Hat", icon: "/os/redhat.png" },
  { id: 5, name: "AlmaLinux", icon: "/os/almalinux.png" },
  { id: 6, name: "Fedora", icon: "/os/fedora.png" },
];

export default function OsSetup() {
  return (
    <section className="OsSetup">
      <div className="OsBox">
        <h2 className="OsTitle">Free OS Setup for Dedicated Servers</h2>
        <p className="OsText">
          Need a Custom OS? Duis aute irure dolor in reprehenderit in voluptate
          velit esse cillum dolore eu fugiat
        </p>

        <div className="OsGrid">
          {systems.map((item) => (
            <div className="OsItem" key={item.id}>
              <img src={item.icon} alt={item.name} />
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}