export default function EducationRecognition() {
  return (
    <section id="education" className="editorial-work" aria-labelledby="education-heading">
      <div className="editorial-section-heading">
        <h2 id="education-heading">Education &amp; Recognition</h2>
        <p lang="th">การศึกษาและผลงาน</p>
      </div>
      <div className="editorial-story__content space-y-8 leading-relaxed">
        <div className="space-y-2">
          <h3 className="text-xl font-medium">Education</h3>
          <p>
            I graduated from Narinukun School and am now pursuing a bachelor’s
            degree in Data Science and Software Innovation at Ubon Ratchathani University.
          </p>
          <p lang="th">
            ผมจบจากโรงเรียนนารีนุกูล ปัจจุบันกำลังศึกษาระดับปริญญาตรี
            สาขาวิทยาการข้อมูลและนวัตกรรมซอฟต์แวร์ มหาวิทยาลัยอุบลราชธานี
          </p>
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-medium">Google Student Ambassador</h3>
          <p>I was selected for Batch 2 of the Google Student Ambassador program.</p>
          <p lang="th">ผมได้รับคัดเลือกเป็น Google Student Ambassador รุ่นที่ 2</p>
          <a className="underline underline-offset-4" href="https://www.googlestudentambassador.info/th/listGSA">
            Selection announcement · <span lang="th">ประกาศรายชื่อ</span>
          </a>
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-medium">LangTake · UBU Engineering Technology Day 2026</h3>
          <p>
            Our team received an honorable mention in the pre-university project
            category for LangTake, an app for learning foreign languages through images.
          </p>
          <p lang="th">
            ทีมของเราได้รับรางวัลชมเชยประเภทโครงงานระดับก่อนอุดมศึกษา
            จากผลงาน LangTake แอปเรียนภาษาต่างประเทศผ่านรูปภาพ
          </p>
          <a className="underline underline-offset-4" href="https://enapp.ubu.ac.th/App/entech2026/List_reward_project.php">
            Official results · <span lang="th">ผลการแข่งขัน</span>
          </a>
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-medium">Webpage Creation (Text Editor) · 70th Student Arts and Crafts Competition</h3>
          <p>
            My teammate and I represented Don Mod Daeng Wittayakhom School in the
            lower-secondary division for the 2022 academic year. We won first place
            and a gold medal at the district competition, then a bronze medal at the
            national-level Northeastern regional competition in Roi Et.
          </p>
          <p lang="th">
            ผมกับเพื่อนร่วมทีมเป็นตัวแทนโรงเรียนดอนมดแดงวิทยาคม
            แข่งขันการสร้าง Webpage ประเภท Text Editor ระดับมัธยมศึกษาตอนต้น
            ทีมของเราได้รับรางวัลชนะเลิศเหรียญทองระดับเขต
            และเหรียญทองแดง งานศิลปหัตถกรรมนักเรียนระดับชาติ ภาคตะวันออกเฉียงเหนือ ครั้งที่ 70 (ปีการศึกษา 2565) ที่จังหวัดร้อยเอ็ด
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            <a className="underline underline-offset-4" href="https://esan70.sillapa.net/sm-ubn1/modules/report/report_winner.php?order=school">
              District results · <span lang="th">ผลการแข่งขันระดับเขต</span>
            </a>
            <a className="underline underline-offset-4" href="https://esan70.sillapa.net/sm-esan/modules/report/report_all_compet_office.php?area_sm=48&area_type_id=2&province_id=76&zone_num=1">
              Regional results · <span lang="th">ผลการแข่งขันระดับชาติ ภาคตะวันออกเฉียงเหนือ</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
