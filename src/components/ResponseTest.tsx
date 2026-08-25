const ResponsiveTest = () => {
  return (
    <div className="min-h-screen bg-gray-100 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="rounded-2xl bg-white p-5 shadow-sm sm:p-8">
          <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl lg:text-4xl">
            NPS Management System
          </h1>

          <p className="mt-2 text-sm text-gray-600 sm:text-base">
            Responsive MERN application
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl bg-gray-50 p-5">
              <p className="text-sm text-gray-500">
                Total Responses
              </p>

              <p className="mt-2 text-2xl font-bold">
                120
              </p>
            </div>

            <div className="rounded-xl bg-gray-50 p-5">
              <p className="text-sm text-gray-500">
                Promoters
              </p>

              <p className="mt-2 text-2xl font-bold">
                80
              </p>
            </div>

            <div className="rounded-xl bg-gray-50 p-5">
              <p className="text-sm text-gray-500">
                Passives
              </p>

              <p className="mt-2 text-2xl font-bold">
                25
              </p>
            </div>

            <div className="rounded-xl bg-gray-50 p-5">
              <p className="text-sm text-gray-500">
                Detractors
              </p>

              <p className="mt-2 text-2xl font-bold">
                15
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResponsiveTest;