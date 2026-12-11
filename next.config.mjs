/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects(){
    return [
      {source:'/Financial%20service.html',destination:'/financial%20service',permanent:true},
      {source:'/contact.html',destination:'/contact',permanent:true},
      {source:'/index.html',destination:'/',permanent:true}
    ]
  },
  async rewrites(){
    return [{source:'/financial%20service',destination:'/services'}];
  }
};
export default nextConfig;
