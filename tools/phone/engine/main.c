#include <stdio.h>
#include "lua.h"
#include "lauxlib.h"
#include "lualib.h"
int luaopen_utf8(lua_State*);
static lua_State *L;
#include <emscripten.h>
EMSCRIPTEN_KEEPALIVE const char* run(const char* s){ if(!L){L=luaL_newstate();luaL_openlibs(L);luaL_getsubtable(L,LUA_REGISTRYINDEX,"_PRELOAD");lua_pushcfunction(L,luaopen_utf8);lua_setfield(L,-2,"lua-utf8");lua_pop(L,1);}
 lua_settop(L,0); if(luaL_dostring(L,s)) return lua_tostring(L,-1); return lua_gettop(L)?luaL_tolstring(L,-1,0):""; }
