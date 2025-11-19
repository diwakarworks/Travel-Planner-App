import type { NextConfig } from "next";


const nextConfig: NextConfig = {
  
  images:{
    remotePatterns:[
    {
      hostname: "3pzpetsrx8.ufs.sh"
    },
    {
        hostname: "www.hdwallpapers.in"
    }
  ]
},
eslint: {
    ignoreDuringBuilds: true,
  }
};

export default nextConfig;
