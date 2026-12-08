#!/usr/bin/env bash
if [[ $1 ]]
then
    curl -o index.html "$1"
    sed -i 's/\/store\//https:\/\/57st.su\/store\//g' index.html
else
    curl -s 'http://localhost/' > index.html

    curl -s 'http://localhost/articles/126' >> index.html
    curl -s 'http://localhost/articles/137' >> index.html
    curl -s 'http://localhost/articles/143' >> index.html
    curl -s 'http://localhost/articles/3' >> index.html
    curl -s 'http://localhost/articles/57' >> index.html
    curl -s 'http://localhost/error' >> index.html
fi

sed -i '/<link rel="stylesheet"/d' index.html
sed -i '/<script src=/d' index.html
sed -i '/<script type="module"/d' index.html

sed -i "/<title>/r mixin.txt" index.html

if ! [[ $1 ]]
then
    rm -r dist
    npm run build
    sed -i 's/assets/store\/assets/g' dist/assets/index-*.css
    cp -rp dist/assets ../magazinna/store/
fi
