import style from "./page.module.css";
import "./globals.css";
export default function Home() {
  return (
    <div className={style.box}>
      <Profile />
    </div>
  );
}

const Profile = () => {
  return (
    <div className={style.profile}>
      <div className={style.photo}></div>

      <div className={style.name}>
        Sophie Bennett{" "}
        <img src="/vertif.png" alt="" style={{ width: "24px" }} />
      </div>

      <p className={style.shit}>
        Product Designer who focuses on simplicity & usability.
      </p>

      <div className={style.three_container}>
        <p
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <img src="/followers.png" alt="" />
          312
        </p>
        <p
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <img src="/check.png" alt="" />
          48
        </p>
        <div className={style.follow}>Follow +</div>
      </div>
    </div>
  );
};
