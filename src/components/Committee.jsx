import rakesh from "../assets/Rakesh Kumar Sanodiya.png";
import ranjeet from "../assets/ranjeet.jpeg";
import director from "../assets/Prof. Bhartendu K Singh.jpg";


const Committee = () => {
  return (
    <div className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-16 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
          Organizing Committee
        </h2>

        {/* Chief Patron & Chairperson */}
        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold text-gray-800 mb-3">Chief Patron & Chairperson</h3>
          <div className="w-64 h-64 mx-auto flex justify-center items-center overflow-hidden rounded-full">
            <img src={director} alt="Prof. Bhartendu K Singh" className="object-cover w-full h-full" />
          </div>
          <p className="text-blue-600 font-medium mt-4">Prof. Bhartendu K Singh</p>
          <p className="text-gray-600">Director, IIITDM Jabalpur</p>
        </div>

        {/* Conveners */}
        <h3 className="text-2xl font-bold text-center mb-8 text-gray-800">Conveners</h3>
        <div className="grid md:grid-cols-2 gap-12 justify-items-center">
          {[
            { name: "Dr. Rakesh Kumar Sanodiya", photo: rakesh, department: "Computer Science and Engineering" },
            { name: "Dr. Ranjeet Kumar Ranjan", photo: ranjeet, department: "Computer Science and Engineering" }
          ].map((member) => (
            <div
              key={member.name}
              className="group bg-white rounded-xl shadow-lg overflow-hidden max-w-sm transform hover:scale-102 transition-all duration-300 hover:shadow-xl"
            >
              <div className="w-64 ml-15 h-64 flex justify-center items-center overflow-hidden rounded-full">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="object-cover w-full h-full"
                />
              </div>

              <div className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-3 text-gray-800 group-hover:text-blue-600 transition-colors">
                  {member.name}
                </h3>
                <p className="text-gray-600">{member.department}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Committee;