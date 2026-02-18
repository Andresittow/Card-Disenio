export default function Cards() {
  return (
    <div className="min-h-screen bg-zinc-200 flex items-center justify-center p-10">

      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-14">

        {/* ================= NEW YORK ================= */}
        <div className="w-72 bg-white rounded-[35px] p-2 shadow-2xl">

          <div className="relative h-[500px] rounded-[28px] overflow-hidden">

            <img
              src="https://images.unsplash.com/photo-1500916434205-0c77489c6cf7?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0"
              alt="New York"
              className="w-full h-full object-cover"
            />

            {/* overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

            <div className="absolute bottom-0 w-full p-6 text-white flex flex-col gap-2">

              <h2 className="text-3xl font-semibold">New York</h2>
              <p className="text-gray-300">Economy</p>

              <div className="flex gap-4 text-sm mt-2">
                <span>from $120</span>
                <span>✈ JFK</span>
              </div>

              <div className="flex justify-center mt-6">
                <button className="bg-white text-black px-10 py-3 rounded-full font-medium shadow-lg hover:scale-105 transition">
                  Search flight
                </button>
              </div>

            </div>
          </div>
        </div>

        {/* ================= SAN FRANCISCO ================= */}
        <div className="w-72 bg-white rounded-[35px] p-2 shadow-2xl flex flex-col">

          <div className="w-full h-72 rounded-[28px] overflow-hidden">
            <img
              src="https://plus.unsplash.com/premium_photo-1673002094407-a72547fa791a?fm=jpg&q=60&w=3000"
              alt="San Francisco"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-5 flex flex-col gap-2">

            <h2 className="text-3xl font-semibold text-zinc-800">
              San Francisco
            </h2>

            <p className="text-zinc-500">
              Premium economy
            </p>

            <div className="flex gap-4 text-sm mt-2 text-zinc-700">
              <span>from <b>$240</b></span>
              <span>✈ SFO</span>
            </div>

            <button className="mt-8 bg-black text-white py-3 rounded-full font-medium shadow-lg hover:scale-105 transition">
              Search flight
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}
