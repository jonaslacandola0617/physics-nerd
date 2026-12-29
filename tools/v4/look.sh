n=$1; f=renders/ep${n}_v4.mp4
fr=$(python3 -I $S/picframes.py $n | sed 's/.*://;s/ $//')
sel=$(echo $fr | tr ',' '\n' | sed 's/.*/eq(n\\,&)/' | paste -sd+)
ffmpeg -v error -y -i $f -vf "select='$sel',scale=230:-2,crop=230:290:0:50,tile=7x1" -fps_mode passthrough -frames:v 1 $S/l1_$n.png
ffmpeg -v error -y -i $f -vf "fps=1/2,scale=80:-2,crop=80:102:0:18,tile=20x1" -frames:v 1 $S/l2_$n.png
ffmpeg -v error -y -i $S/l1_$n.png -i $S/l2_$n.png -filter_complex "[0]scale=1600:-2[a];[1]scale=1600:-2[b];[a][b]vstack" $S/look_$n.png
echo "$n $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f) $(ffmpeg -hide_banner -nostats -i $f -af ebur128=peak=true -f null - 2>&1 | grep -E '^ +(I|Peak):' | tr -d '\n')"
